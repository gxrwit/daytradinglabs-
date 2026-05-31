const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const standaloneDir = path.join(__dirname, ".next", "standalone");

function copyAssets() {
  const publicSrc = path.join(__dirname, "public");
  const publicDest = path.join(standaloneDir, "public");
  if (fs.existsSync(publicSrc) && !fs.existsSync(publicDest)) {
    fs.cpSync(publicSrc, publicDest, { recursive: true });
    console.log("Copied public assets");
  }

  const staticSrc = path.join(__dirname, ".next", "static");
  const staticDest = path.join(standaloneDir, ".next", "static");
  if (fs.existsSync(staticSrc) && !fs.existsSync(staticDest)) {
    fs.mkdirSync(path.join(standaloneDir, ".next"), { recursive: true });
    fs.cpSync(staticSrc, staticDest, { recursive: true });
    console.log("Copied static assets");
  }
}

const serverPath = path.join(standaloneDir, "server.js");
if (!fs.existsSync(serverPath)) {
  console.error("Build not found. Run: npm run build");
  process.exit(1);
}

copyAssets();

const port = process.env.PORT || "3000";

const server = spawn("node", [serverPath], {
  env: { ...process.env, PORT: String(port) },
  stdio: "inherit",
});

server.on("exit", (code) => {
  process.exit(code);
});
