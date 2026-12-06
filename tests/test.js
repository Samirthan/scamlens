// Run with: node tests/test.js
const assert = require("assert");
const path = require("path");
const { analyse, detectLanguage, registeredDomain, parseUrl } = require(path.join(__dirname, "..", "rules.js"));
const samples = require("./samples.json");

let failed = 0;
function check(name, fn) {
  try {
    fn();
    console.log("  ok   " + name);
  } catch (e) {
    failed++;
    console.log("  FAIL " + name + "\n       " + e.message);
  }
}

console.log("Unit checks");
check("language detection en/si/ta", () => {
  assert.strictEqual(detectLanguage("Hello there"), "en");
  assert.strictEqual(detectLanguage("ඔබේ පාර්සලය රේගුවේ"), "si");
  assert.strictEqual(detectLanguage("வாழ்த்துக்கள் நீங்கள்"), "ta");
});
check("registeredDomain handles .gov.lk and plain", () => {
  assert.strictEqual(registeredDomain("a.b.dialog.lk"), "dialog.lk");
  assert.strictEqual(registeredDomain("customs.gov.lk"), "customs.gov.lk");
  assert.strictEqual(registeredDomain("x.customs.gov.lk"), "customs.gov.lk");
});
check("parseUrl strips trailing punctuation and flags http", () => {
  const u = parseUrl("http://evil.top/x.");
  assert.strictEqual(u.host, "evil.top");
  assert.ok(u.insecure);
});
check("empty input is low risk", () => {
  const r = analyse("");
  assert.strictEqual(r.level, "low");
  assert.strictEqual(r.score, 0);
});
check("lookalike flagged only for non-official domain", () => {
  const bad = analyse("pay at https://combank-login.top");
  assert.ok(bad.flags.some((f) => f.id === "lookalike"));
  const good = analyse("see https://www.combank.lk");
  assert.ok(!good.flags.some((f) => f.id === "lookalike"));
});
check("highlight ranges are within bounds and non-overlapping", () => {
  for (const s of samples) {
    const r = analyse(s.text);
    let prev = 0;
    for (const x of r.ranges) {
      assert.ok(x.start >= prev && x.end <= s.text.length && x.end > x.start, s.name);
      prev = x.end;
    }
  }
});

console.log("\nSample messages (synthetic)");
for (const s of samples) {
  check(s.name + " -> " + s.expect, () => {
    const r = analyse(s.text);
    assert.strictEqual(r.level, s.expect, `got ${r.level} (score ${r.score}); flags: ${r.flags.map((f) => f.id).join(",")}`);
  });
}

console.log(failed ? `\n${failed} FAILED` : "\nAll tests passed");
process.exit(failed ? 1 : 0);
