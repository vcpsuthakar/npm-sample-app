import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

let server;
let baseUrl;

before(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server.close();
});

test("GET /health returns ok", async () => {
  const res = await fetch(`${baseUrl}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "ok" });
});

test("POST /fees returns fee and total", async () => {
  const res = await fetch(`${baseUrl}/fees`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ amount: 200, method: "CARD" }),
  });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { amount: 200, method: "CARD", fee: 3, total: 203 });
});

test("POST /fees rejects bad input", async () => {
  const res = await fetch(`${baseUrl}/fees`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ amount: 0, method: "CARD" }),
  });
  assert.equal(res.status, 400);
});
