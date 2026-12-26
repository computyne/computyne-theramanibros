import {test} from "node:test";
import assert from "node:assert/strict";
import {readNumber, budgetResults, freightResults} from "../src/libs/reviewCalculations.mjs";

test("accept amounts in cents and whole counts, rejecting malformed values", () => {
  assert.equal(readNumber("1,234.05"), 123405);
  assert.equal(readNumber(".29"), 29);
  assert.equal(readNumber("2,050", true), 2050);
  assert.equal(readNumber("0"), 0);
  for (const bad of ["", "-1", "0.004", "1,10", "5e4", "NaN", "Infinity"]) {
    assert.equal(readNumber(bad), null);
  }
  assert.equal(readNumber("1.5", true), null);
});

test("year-one savings include transition once and payback uses unrounded recurring savings", () => {
  const results = budgetResults(15500000, 10700000, 0, 1200000);
  assert.deepEqual(results, {
    avoidable: 15500000, recurring: 4800000, net: 3600000,
    monthly: 400000, payback: 3, reduction: 36 / 155,
  });
  const retained = budgetResults(15500000, 10700000, 600000, 1200000);
  assert.equal(retained.net, 3000000);
  assert.equal(retained.payback, 12000 / 3500);
  assert.equal(retained.reduction, 30 / 155);
  assert.equal(budgetResults(12001, 0, 0, 0).payback, 0);
});

test("zero baseline, invalid retention and negative recurring savings", () => {
  assert.equal(budgetResults(0, 0, 0, 0).reduction, null);
  assert.equal(budgetResults(0, 0, 0, 0).payback, null);
  assert.equal(budgetResults(100, 0, 101, 0), null);
  assert.equal(budgetResults(100, null, 0, 0), null);
  const result = budgetResults(100, 150, 25, 10);
  assert.equal(result.net, -85);
  assert.equal(result.payback, null);
});

test("12 months of freight findings match the two groups in the example", () => {
  const rows = [
    {type:"Billing error", count:"24", average:"410"},
    {type:"Billing error", count:"150", average:"38"},
    {type:"Billing error", count:"1", average:"14,000"},
    {type:"Contract term", count:"288", average:"75"},
  ];
  assert.deepEqual(freightResults(rows), {
    amounts: [984000, 570000, 1400000, 2160000],
    totals: {errors: 2954000, terms: 2160000, total: 5114000},
  });
  rows[0].type = "Contract term";
  assert.deepEqual(freightResults(rows).totals, {errors:1970000, terms:3144000, total:5114000});
});

test("invalid or unsafe freight amounts suppress totals instead of silently omitting a row", () => {
  const row = {type:"Billing error", count:"3", average:"0.05"};
  assert.equal(freightResults([row]).totals.total, 15);
  for (const invalid of [{count:"-1"}, {count:"1.2"}, {average:""}, {count:"999999999", average:"999999999"}]) {
    assert.equal(freightResults([row, {...row, ...invalid}]).totals, null);
  }
});
