// Run manually against a running local test server. Creates two test users.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
const base = "http://127.0.0.1:5000/api";
function session() {
  let cookie = "";
  return async (method, path, status, body) => {
    const res = await fetch(base + path, {
      method,
      headers: {
        cookie,
        "Content-Type": "application/json",
        "X-CloudTrack": "1",
      },
      body: JSON.stringify(body),
    });
    assert.equal(
      res.status,
      status,
      method + " " + path + " returned " + res.status,
    );
    if (res.headers.has("set-cookie"))
      cookie = res.headers.get("set-cookie").split(";")[0];
    if (status !== 204) return res.json();
  };
}
const a = session(),
  b = session();
const user = {
  email: randomUUID() + "@example.com",
  name: "Test",
  password: randomUUID(),
};
await a("GET", "/resources", 401);
await a("POST", "/auth/register", 201, user);
await b("POST", "/auth/register", 409, user);
await b("POST", "/auth/register", 201, { ...user, email: "b" + user.email });
const row = {
  name: "Server",
  provider: "AWS",
  type: "VM",
  region: "us-east-1",
  monthlyCost: 12,
  status: "Running",
};
await a("POST", "/resources", 400, { ...row, monthlyCost: -1 });
const saved = await a("POST", "/resources", 201, row);
const path = "/resources/" + saved.id;
for (const method of ["GET", "PUT", "DELETE"])
  await b(method, path, 404, method === "PUT" ? row : undefined);
assert.deepEqual(await b("GET", "/resources", 200), []);
await a("PUT", path, 200, { ...row, monthlyCost: 45 });
await a("POST", "/auth/logout", 204);
await a("POST", "/auth/login", 200, user);
assert.equal((await a("GET", path, 200)).monthlyCost, 45);
await a("DELETE", path, 200);
assert.deepEqual(await a("GET", "/resources", 200), []);
console.log("Authentication, validation, CRUD and ownership checks passed");
