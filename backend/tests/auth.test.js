import { test, after } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { randomUUID } from "node:crypto";

import app from "../src/app.js";
import { prisma } from "../src/config/database.js";

const testEmails = [];

after(async () => {
  if (testEmails.length > 0) {
    await prisma.user.deleteMany({
      where: {
        email: {
          in: testEmails,
        },
      },
    });
  }

  await prisma.$disconnect();
});

// Successful registration
test("POST /api/auth/register should create a new user", async () => {
  const email = `test-${randomUUID()}@example.com`;
  testEmails.push(email);

  const response = await request(app)
    .post("/api/auth/register")
    .send({
      name: "Automated Test",
      email,
      password: "SecurePass123",
    });

  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.user.email, email);
  assert.equal(response.body.data.user.role, "CUSTOMER");

  // Password must never be returned
  assert.equal("password" in response.body.data.user, false);
});

// Duplicate email
test("POST /api/auth/register should reject duplicate email", async () => {
  const email = `duplicate-${randomUUID()}@example.com`;
  testEmails.push(email);

  const payload = {
    name: "Duplicate Test",
    email,
    password: "SecurePass123",
  };

  const firstResponse = await request(app)
    .post("/api/auth/register")
    .send(payload);

  assert.equal(firstResponse.status, 201);

  const secondResponse = await request(app)
    .post("/api/auth/register")
    .send(payload);

  assert.equal(secondResponse.status, 409);
  assert.equal(
    secondResponse.body.message,
    "Email is already registered"
  );
});

// Invalid registration data
test("POST /api/auth/register should reject invalid input", async () => {
  const response = await request(app)
    .post("/api/auth/register")
    .send({
      name: "A",
      email: "invalid-email",
      password: "123",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Validation failed");
  assert.ok(response.body.errors.length >= 3);
});
