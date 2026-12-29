#!/usr/bin/env node
"use strict";
/**
 * Stops secrets before they reach this public repository.
 *   node check-secrets.cjs --staged    what the next commit would hold
 *   node check-secrets.cjs --tracked   every tracked file (CI)
 * Prints the place and the rule, never the value. Exit status 1: something was found.
 */
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const BLOCKED_FILE =
  /(^|\/)(\.env(\.(?!example$)[^/]*)?|\.component-contracts|settings\.local\.json|id_(rsa|ed25519)|[^/]+\.(pem|key|p12|pfx))$/i;

const RULES = [
  ["Figma 토큰", /\bfigd_[\w-]{20,}/],
  ["GitHub 토큰", /\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,})/],
  ["AI 서비스 키", /\bsk-[\w-]{20,}/],
  ["Google 키", /\bAIza[\w-]{35}/],
  ["AWS 키", /\b(AKIA|ASIA)[A-Z0-9]{16}\b/],
  ["Slack 토큰", /\bxox[abprs]-[\w-]{10,}/],
  ["개인 키", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["비밀번호가 든 접속 주소", /\b[a-z][a-z0-9+]*:\/\/[^\s:/@"'`]+:[^\s/@"'`$]{4,}@/i],
  [
    "비밀 값으로 보이는 문자열",
    /(token|secret|passw(or)?d|api[_-]?key)[\w-]*["']?\s*[:=]\s*["']?(?=[\w+/-]*\d)[\w+/-]{20,}/i,
  ],
  ["개인 폴더 경로", /[A-Z]:[\\/]+Users[\\/]+(?!(name|user|username)\b)\w+/i],
];

/** Values in the ignored local files. They must not appear anywhere. */
function localSecrets(root) {
  const files = execFileSync(
    "git",
    ["ls-files", "-z", "--others", "--ignored", "--exclude-standard", "--directory"],
    { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 },
  ).split("\0");
  const values = [];
  for (const file of files) {
    if (!/(^|\/)(\.env[^/]*|\.component-contracts)$/.test(file)) continue;
    for (const line of fs.readFileSync(path.join(root, file), "utf8").split(/\r?\n/)) {
      const m = /^\s*(?:export\s+)?(\w+)\s*=\s*["']?(.+?)["']?\s*$/.exec(line);
      if (m && m[2].length >= 8 && /TOKEN|SECRET|PASS|API_?KEY|PRIVATE|DATABASE_URL/i.test(m[1]))
        values.push(m[2]);
    }
  }
  return values;
}

function scan(file, text, secrets = []) {
  const found = [];
  if (BLOCKED_FILE.test(file)) found.push([file, 0, "올리면 안 되는 파일"]);
  // Windows PowerShell writes UTF-16: without the NUL bytes its text is readable here.
  text.replaceAll("\0", "").split("\n").forEach((line, i) => {
    if (secrets.some((s) => line.includes(s))) found.push([file, i + 1, "로컬 설정 파일의 비밀 값"]);
    for (const [name, re] of RULES) if (re.test(line)) found.push([file, i + 1, name]);
  });
  return found;
}

function main(mode) {
  if (mode !== "--staged" && mode !== "--tracked") {
    console.error("usage: check-secrets.cjs --staged | --tracked");
    return 2;
  }
  const git = (...args) => execFileSync("git", args, { maxBuffer: 1 << 28 });
  const root = git("rev-parse", "--show-toplevel").toString().trim();
  process.chdir(root);
  const list =
    mode === "--staged"
      ? git("diff", "--cached", "--name-only", "-z", "--diff-filter=ACMRT")
      : git("ls-files", "-z");
  const files = list.toString().split("\0").filter(Boolean);
  const secrets = localSecrets(root);
  const found = files.flatMap((file) =>
    scan(file, (mode === "--staged" ? git("show", `:${file}`) : fs.readFileSync(file)).toString("utf8"), secrets),
  );
  for (const [file, line, rule] of found) console.error(`  ${file}${line ? `:${line}` : ""}  ${rule}`);
  console.log(`비밀 정보 검사: 파일 ${files.length}개, 발견 ${found.length}건`);
  return found.length ? 1 : 0;
}

module.exports = { scan };
if (require.main === module) process.exitCode = main(process.argv[2]);
