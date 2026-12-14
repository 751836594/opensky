const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { hourly, scenarios, table } = require("../scripts/costs");
test("published spending examples match the calculator", () => {
  const doc = fs.readFileSync(require.resolve("../docs/costs.md"), "utf8");
  assert(doc.includes(table()));
  const regular = hourly(scenarios[1]);
  assert.equal(regular.realtime.toFixed(2), "1.33");
  assert.equal(regular.router.toFixed(2), "0.30");
  assert.equal(hourly(scenarios[1], 0).realtime.toFixed(2), "2.55");
});
