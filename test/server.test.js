import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "../src/server.js";

async function withServer(fn) {
  const server = createServer();
  await new Promise((r) => server.listen(0, r));
  const base = `http://127.0.0.1:${server.address().port}`;
  try { await fn(base); } finally { server.close(); }
}

test("health check", () => withServer(async (base) => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
}));

test("ver returns the API version from package.json", () => withServer(async (base) => {
  const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const res = await fetch(`${base}/ver`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { version });
}));

test("ver is read-only", () => withServer(async (base) => {
  const res = await fetch(`${base}/ver`, { method: "POST", body: "{}" });
  assert.equal(res.status, 404);
}));

test("bonjour returns French message and timestamp", () => withServer(async (base) => {
  const res = await fetch(`${base}/bonjour`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.message, "Bonjour le monde !");
  assert.ok(!Number.isNaN(Date.parse(body.timestamp)));
}));

test("bonjouno returns Italian message and timestamp", () => withServer(async (base) => {
  const res = await fetch(`${base}/bonjouno`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.message, "Ciao mondo!");
  assert.ok(!Number.isNaN(Date.parse(body.timestamp)));
}));

test("marhaba returns Arabic message and timestamp", () => withServer(async (base) => {
  const res = await fetch(`${base}/marhaba`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /charset=utf-8/);
  const body = await res.json();
  assert.equal(body.message, "مرحبا بالعالم!");
  assert.ok(!Number.isNaN(Date.parse(body.timestamp)));
}));

test("multiply returns the product of a and b", () => withServer(async (base) => {
  const res = await fetch(`${base}/multiply?a=6&b=7`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { result: 42 });
  assert.deepEqual(await (await fetch(`${base}/multiply?a=-1.5&b=2`)).json(), { result: -3 });
}));

test("multiply rejects missing or non-numeric input with 400", () => withServer(async (base) => {
  for (const qs of ["", "?a=2", "?a=2&b=", "?a=x&b=3", "?a=Infinity&b=1"]) {
    const res = await fetch(`${base}/multiply${qs}`);
    assert.equal(res.status, 400, qs);
    assert.ok((await res.json()).error);
  }
}));

test("create then list",() => withServer(async (base) => {
  const created = await fetch(`${base}/todos`, { method: "POST", body: JSON.stringify({ title: "buy milk" }) });
  assert.equal(created.status, 201);
  const list = await (await fetch(`${base}/todos`)).json();
  assert.equal(list.length, 1);
  assert.equal(list[0].title, "buy milk");
}));

test("bad input returns 400", () => withServer(async (base) => {
  const res = await fetch(`${base}/todos`, { method: "POST", body: JSON.stringify({ title: "" }) });
  assert.equal(res.status, 400);
}));

test("delete removes a todo and returns 204", () => withServer(async (base) => {
  const created = await (await fetch(`${base}/todos`, { method: "POST", body: JSON.stringify({ title: "x" }) })).json();
  const res = await fetch(`${base}/todos/${created.id}`, { method: "DELETE" });
  assert.equal(res.status, 204);
  assert.equal((await (await fetch(`${base}/todos`)).json()).length, 0);
}));

test("delete unknown id returns 404", () => withServer(async (base) => {
  const res = await fetch(`${base}/todos/999`, { method: "DELETE" });
  assert.equal(res.status, 404);
}));
