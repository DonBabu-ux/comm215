const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

test("public and portal entry points exist", () => {
  assert.ok(fs.existsSync(path.join(root, "index.html")));
  assert.ok(fs.existsSync(path.join(root, "hillcrest.html")));
  assert.ok(fs.existsSync(path.join(root, "portal.html")));
  assert.ok(fs.existsSync(path.join(root, "login.html")));
  assert.ok(fs.existsSync(path.join(root, "signup.html")));
});

test("project documentation page exists and is linked", () => {
  assert.ok(fs.existsSync(path.join(root, "documentation.html")));
  assert.ok(fs.existsSync(path.join(root, "documentation.css")));
  assert.ok(fs.existsSync(path.join(root, "documentation.js")));
  const home = fs.readFileSync(path.join(root, "hillcrest.html"), "utf8");
  assert.match(home, /href="documentation\.html"/);
  const docs = fs.readFileSync(path.join(root, "documentation.html"), "utf8");
  for (const section of ["overview", "repository", "architecture", "public-site", "portal", "backend", "issues"]) {
    assert.match(docs, new RegExp('id="' + section + '"'));
  }
});

test("JavaScript entry points parse", () => {
  const vm = require("node:vm");
  for (const file of ["hillcrest.js", "sms.js", "auth.js", "documentation.js"]) {
    const source = fs.readFileSync(path.join(root, file), "utf8");
    assert.doesNotThrow(() => new vm.Script(source), file);
  }
});

test("Firebase security and backend files exist", () => {
  assert.ok(fs.existsSync(path.join(root, "firestore.rules")));
  assert.ok(fs.existsSync(path.join(root, "storage.rules")));
  assert.ok(fs.existsSync(path.join(root, "firebase.json")));
  assert.ok(fs.existsSync(path.join(root, "functions", "index.js")));
});
