#!/usr/bin/env node
"use strict";
/** Usage: check-advisories.cjs <deps.json of scan-deps.cjs>. Exit status 1: a high or critical advisory. */
const MINOR = ["LOW", "MODERATE", "MEDIUM"];

/** An unknown severity blocks too: somebody has to look at it. */
const blocks = (advisory) => !MINOR.includes(String(advisory.severity).toUpperCase());

/** What the scan could not look up. Without this, "0 advisories" could mean "nothing was checked". */
function gaps({ advisories, errors = [], lockfiles = [], packages = [] }) {
  const list = errors.map(String);
  if (!Array.isArray(advisories)) list.push("취약점 목록이 없습니다");
  if (!packages.length) list.push("읽은 패키지가 없습니다");
  for (const l of lockfiles) if (l.error) list.push(`${l.path ?? l.file}: ${l.error}`);
  for (const p of packages) if (p.private) list.push(`${p.name}@${p.version}: ${p.private}`);
  return list;
}

function main(file) {
  const report = JSON.parse(require("node:fs").readFileSync(file, "utf8"));
  const missing = gaps(report);
  if (missing.length) {
    console.error("취약점 검사가 전부 끝나지 않았습니다.");
    for (const line of missing.slice(0, 20)) console.error(`  ${line}`);
    return 2;
  }
  const { advisories } = report;
  for (const a of advisories)
    console.log(`${blocks(a) ? "차단" : "참고"}  ${a.severity}  ${a.package}@${a.version}  ${a.url}`);
  const count = advisories.filter(blocks).length;
  console.log(`의존성 취약점: 전체 ${advisories.length}건, 차단 ${count}건`);
  return count ? 1 : 0;
}

module.exports = { blocks, gaps };
if (require.main === module) process.exitCode = main(process.argv[2]);
