"""Local dev server that disables browser caching and accepts visa PDF uploads.

Usage:  python serve.py          (port 8000)
        python serve.py 9000     (custom port)

POST /api/visa-pdf
  multipart fields: passportNumber, pdf
  saves to visa-verification-confirmation/pdfs/<PASSPORT>.pdf

DELETE /api/visa-pdf?passportNumber=<PASSPORT>
  deletes that PDF from the same folder
"""
import json
import re
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

ROOT = Path(__file__).resolve().parent
PDF_DIR = (
    ROOT
    / "process-to-apply"
    / "once-you-have-a-visa"
    / "manage-your-visa-and-passport"
    / "visa-verification-confirmation"
    / "pdfs"
)
MAX_PDF_BYTES = 15 * 1024 * 1024
PASSPORT_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_-]{0,40}$")


def safe_passport(value):
    text = str(value or "").strip().upper()
    if not PASSPORT_RE.match(text):
        return None
    return text


def parse_multipart(body, content_type):
    match = re.search(r"boundary=(?P<b>[^;]+)", content_type or "", re.I)
    if not match:
        raise ValueError("Missing upload boundary.")
    boundary = match.group("b").strip().strip('"').encode("ascii", "ignore")
    if not boundary:
        raise ValueError("Missing upload boundary.")

    fields = {}
    files = {}
    for part in body.split(b"--" + boundary):
        if not part or part in (b"--", b"--\r\n", b"\r\n"):
            continue
        if part.startswith(b"--"):
            continue
        if part.startswith(b"\r\n"):
            part = part[2:]
        if part.endswith(b"\r\n"):
            part = part[:-2]
        header_blob, sep, data = part.partition(b"\r\n\r\n")
        if not sep:
            continue
        headers = header_blob.decode("utf-8", "replace")
        name_match = re.search(r'name="([^"]+)"', headers)
        if not name_match:
            continue
        name = name_match.group(1)
        filename_match = re.search(r'filename="([^"]*)"', headers)
        if filename_match is not None:
            files[name] = {"filename": filename_match.group(1), "data": data}
        else:
            fields[name] = data.decode("utf-8", "replace").strip()
    return fields, files


class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def send_head(self):
        # Drop conditional headers so the browser never gets a 304 for a stale copy.
        for h in ("If-Modified-Since", "If-None-Match"):
            if h in self.headers:
                del self.headers[h]
        return super().send_head()

    def do_POST(self):
        path = urlparse(self.path).path
        if path != "/api/visa-pdf":
            self.send_error(404, "Not found")
            return
        try:
            self._save_visa_pdf()
        except ValueError as exc:
            self._json(400, {"ok": False, "error": str(exc)})
        except Exception:
            self._json(500, {"ok": False, "error": "PDF could not be saved."})

    def do_DELETE(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/visa-pdf":
            self.send_error(404, "Not found")
            return
        try:
            passport = safe_passport((parse_qs(parsed.query).get("passportNumber") or [""])[0])
            if not passport:
                raise ValueError("Passport number is not valid.")
            target = (PDF_DIR / (passport + ".pdf")).resolve()
            if PDF_DIR.resolve() not in target.parents:
                raise ValueError("PDF delete path is not valid.")
            deleted = False
            if target.is_file():
                target.unlink()
                deleted = True
            self._json(200, {"ok": True, "deleted": deleted, "file": passport + ".pdf"})
        except ValueError as exc:
            self._json(400, {"ok": False, "error": str(exc)})
        except Exception:
            self._json(500, {"ok": False, "error": "PDF could not be deleted."})

    def _save_visa_pdf(self):
        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0 or length > MAX_PDF_BYTES + 64 * 1024:
            raise ValueError("The PDF is empty or too large.")
        body = self.rfile.read(length)
        fields, files = parse_multipart(body, self.headers.get("Content-Type", ""))
        passport = safe_passport(fields.get("passportNumber"))
        if not passport:
            raise ValueError("Passport number is not valid.")
        upload = files.get("pdf")
        if not upload or not upload["data"]:
            raise ValueError("Choose a PDF file.")
        data = upload["data"]
        if len(data) > MAX_PDF_BYTES:
            raise ValueError("The PDF must be 15 MB or smaller.")
        if not data.startswith(b"%PDF"):
            raise ValueError("Only PDF files can be uploaded.")

        PDF_DIR.mkdir(parents=True, exist_ok=True)
        target = (PDF_DIR / (passport + ".pdf")).resolve()
        if PDF_DIR.resolve() not in target.parents:
            raise ValueError("PDF save path is not valid.")
        target.write_bytes(data)
        self._json(200, {"ok": True, "file": passport + ".pdf"})

    def _json(self, status, payload):
        raw = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    handler = partial(NoCacheHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("", port), handler) as httpd:
        print(f"Serving {ROOT} at http://localhost:{port}/ (no-cache)")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass
