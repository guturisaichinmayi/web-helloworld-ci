const test = require("node:test");
const assert = require("node:assert/strict");
const { msg } = require("./script.js");
test("check msg", () => assert.equal(msg(), "OK"));
