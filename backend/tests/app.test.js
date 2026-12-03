
import { test, after } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { prisma } from "../src/config/database.js";

import app from "../src/app.js";

// Health check test
test("GET /api/health should return healthy API and database status", async () => {
  const response = await request(app).get("/api/health");

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.services.api, "up");
  assert.equal(response.body.services.database, "up");

  assert.ok(
    Number.isFinite(Date.parse(response.body.timestamp)),
    "Timestamp should be a valid ISO date"
  );
});

// 404 route test
test("GET /api/invalid should return 404", async () => {
  const response = await request(app).get("/api/invalid");

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Route not found");
});
// Security headers test
test("API should include security headers", async () => {
  const response = await request(app).get("/api/invalid");

  assert.equal(response.headers["x-content-type-options"], "nosniff");
  assert.equal(response.headers["x-frame-options"], "SAMEORIGIN");
});

// CORS configuration test
test("API should allow configured frontend origin", async () => {
  const response = await request(app)
    .get("/api/invalid")
    .set("Origin", "http://localhost:5173");

  assert.equal(
    response.headers["access-control-allow-origin"],
    "http://localhost:5173"
  );

  assert.equal(
    response.headers["access-control-allow-credentials"],
    "true"
  );
});
// Disconnect database after all tests
after(async () => {
  await prisma.$disconnect();
});
