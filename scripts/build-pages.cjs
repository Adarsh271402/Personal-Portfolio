const { execFileSync } = require("node:child_process");
const { writeFileSync } = require("node:fs");
process.env.GITHUB_PAGES = "true";
process.env.PAGES_CUSTOM_DOMAIN ??= "adarshgupta.me";
execFileSync(process.execPath, [require.resolve("next/dist/bin/next"), "build", "--webpack"], { stdio: "inherit" });
writeFileSync("out/.nojekyll", "");
if (process.env.PAGES_CUSTOM_DOMAIN) {
  writeFileSync("out/CNAME", process.env.PAGES_CUSTOM_DOMAIN.trim() + "\n");
}
