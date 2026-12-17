const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = 5500;
const dataDir = path.join(root, "nzeta", "data");
const recordsFile = path.join(dataDir, "records.json");

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

function ensureDataFile() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(recordsFile)) {
    fs.writeFileSync(recordsFile, "[]", "utf8");
  }
}

function readRecords() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(recordsFile, "utf8");
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function writeRecords(list) {
  ensureDataFile();
  fs.writeFileSync(recordsFile, JSON.stringify(list, null, 2), "utf8");
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : null);
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
}

ensureDataFile();

const server = http.createServer(async (req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const method = (req.method || "GET").toUpperCase();

  // Persistent NZeTA demo records API (saved on disk)
  if (urlPath === "/api/nzeta-records") {
    try {
      if (method === "GET") {
        return sendJson(res, 200, { records: readRecords() });
      }
      if (method === "PUT" || method === "POST") {
        const body = await readBody(req);
        const list = body && Array.isArray(body.records) ? body.records : null;
        if (!list) return sendJson(res, 400, { error: "Expected { records: [] }" });
        writeRecords(list);
        return sendJson(res, 200, { ok: true, count: list.length, records: list });
      }
      res.writeHead(405);
      return res.end("Method not allowed");
    } catch (e) {
      return sendJson(res, 500, { error: String(e.message || e) });
    }
  }

  // Fix doubled section paths from bad relative/CLONE_PREFIX links
  // e.g. /visit/visit/foo/ -> /visit/foo/
  const deduped = urlPath.replace(
    /^\/(visit|study|work|live|visas|process-to-apply|about-us)\/\1\//i,
    "/$1/"
  );
  if (deduped !== urlPath) {
    res.writeHead(302, { Location: deduped });
    return res.end();
  }

  let filePath = urlPath;
  // Directory without trailing slash -> redirect to slash (keeps relative links correct)
  const bareDir = path.join(root, filePath.replace(/^\//, ""));
  if (
    !path.extname(filePath) &&
    !filePath.endsWith("/") &&
    fs.existsSync(bareDir) &&
    fs.statSync(bareDir).isDirectory()
  ) {
    res.writeHead(302, { Location: filePath + "/" });
    return res.end();
  }

  if (filePath.endsWith("/")) filePath += "index.html";
  const file = path.join(root, filePath.replace(/^\//, ""));
  if (!file.startsWith(root)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not found: " + urlPath);
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log("Serving " + root + " at http://127.0.0.1:" + port + "/");
  console.log("NZeTA records file: " + recordsFile);
});
