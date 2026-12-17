import fs from "fs";
import path from "path";

const CANDIDATE_PATHS = [
  path.join(process.cwd(), "nzeta", "data", "records.json"),
  path.join(process.cwd(), "nzeta", "data", "nzeta-records.json"),
  path.join(process.cwd(), "data", "records.json"),
  path.join(process.cwd(), "data", "nzeta-records.json"),
];

function readJsonRecords() {
  for (const filePath of CANDIDATE_PATHS) {
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, "utf8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
        if (parsed && Array.isArray(parsed.records)) return parsed.records;
      }
    } catch (err) {
      console.error("Failed reading JSON at", filePath, err);
    }
  }
  return [];
}

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");

  if (req.method === "GET") {
    const records = readJsonRecords();
    return res.status(200).json({ records });
  }

  if (req.method === "PUT" || req.method === "POST") {
    const body =
      typeof req.body === "string"
        ? JSON.parse(req.body || "{}")
        : req.body || {};
    const records = Array.isArray(body.records) ? body.records : [];
    return res.status(200).json({ records });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
