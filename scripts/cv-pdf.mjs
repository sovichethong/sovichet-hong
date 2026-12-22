// Prints the CV on the built home page to public/. Run `npm run cv` after changing CV text.
// shortcut: the PDF is a committed file, so it goes stale if this is not run; move it into CI if that happens.
import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { promisify } from "node:util";
import { BASE_PATH, RESUME_FILE } from "../src/data/portfolio.ts";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2" };

const server = createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname.replace(BASE_PATH, "");
  try {
    const file = path.endsWith("/") ? `${path}index.html` : path;
    const body = await readFile(join("out", file));
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const profile = await mkdtemp(join(tmpdir(), "cv-"));

try {
  const { stderr } = await promisify(execFile)(
    CHROME,
    [
      "--headless",
      `--user-data-dir=${profile}`,
      "--no-pdf-header-footer",
      "--virtual-time-budget=5000",
      `--print-to-pdf=${join("public", RESUME_FILE)}`,
      `http://127.0.0.1:${server.address().port}${BASE_PATH}/`,
    ],
    { timeout: 60_000 },
  );
  if (!stderr.includes("bytes written")) throw new Error(`Chrome made no PDF.\n${stderr}`);
  console.log(`Wrote public/${RESUME_FILE}`);
} finally {
  server.close();
  server.closeAllConnections();
  await rm(profile, { recursive: true, force: true, maxRetries: 5 });
}
