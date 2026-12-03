import { test, after } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { randomUUID } from "node:crypto";
import { verifyAccessToken } from "../src/utils/jwt.js";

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
// Successful login
test("POST /api/auth/login should authenticate user and return JWT", async () => {
  const email = `login-${randomUUID()}@example.com`;
  testEmails.push(email);

  const password = "SecurePass123";

  // Register user first
  const registerResponse = await request(app)
    .post("/api/auth/register")
    .send({
      name: "Login Test",
      email,
      password,
    });

  assert.equal(registerResponse.status, 201);

  // Login with registered credentials
  const loginResponse = await request(app)
    .post("/api/auth/login")
    .send({
      email: email.toUpperCase(),
      password,
    });

  assert.equal(loginResponse.status, 200);
  assert.equal(loginResponse.body.success, true);
  assert.equal(loginResponse.body.message, "Login successful");

  const { user, accessToken } = loginResponse.body.data;

  assert.equal(user.email, email);
  assert.equal(user.role, "CUSTOMER");
  assert.equal("password" in user, false);
  assert.equal(typeof accessToken, "string");

  // Verify JWT
  const decodedToken = verifyAccessToken(accessToken);

  assert.equal(decodedToken.sub, user.id);
  assert.equal(decodedToken.role, "CUSTOMER");
});

// Wrong password
test("POST /api/auth/login should reject incorrect password", async () => {
  const email = `wrong-password-${randomUUID()}@example.com`;
  testEmails.push(email);

  await request(app)
    .post("/api/auth/register")
    .send({
      name: "Wrong Password Test",
      email,
      password: "SecurePass123",
    });

  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email,
      password: "WrongPass123",
    });

  assert.equal(response.status, 401);
  assert.equal(response.body.message, "Invalid email or password");
});

// Non-existing user
test("POST /api/auth/login should reject non-existing email", async () => {
  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: `missing-${randomUUID()}@example.com`,
      password: "SecurePass123",
    });

  assert.equal(response.status, 401);
  assert.equal(response.body.message, "Invalid email or password");
});

// Invalid login data
test("POST /api/auth/login should reject invalid input", async () => {
  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: "invalid-email",
      password: "",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Validation failed");
});
// Profile access without token
test("GET /api/auth/me should reject requests without token", async () => {
  const response = await request(app)
    .get("/api/auth/me");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Authentication required");
});

// Profile access with invalid token
test("GET /api/auth/me should reject invalid token", async () => {
  const response = await request(app)
    .get("/api/auth/me")
    .set("Authorization", "Bearer invalid.token.value");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Invalid or expired token");
});

// Profile access with valid token
test("GET /api/auth/me should return authenticated user profile", async () => {
  const email = `profile-${randomUUID()}@example.com`;
  testEmails.push(email);

  const password = "SecurePass123";

  // Register test user
  const registerResponse = await request(app)
    .post("/api/auth/register")
    .send({
      name: "Profile Test",
      email,
      password,
    });

  assert.equal(registerResponse.status, 201);

  // Login to obtain JWT
  const loginResponse = await request(app)
    .post("/api/auth/login")
    .send({
      email,
      password,
    });

  assert.equal(loginResponse.status, 200);

  const token = loginResponse.body.data.accessToken;

  // Access protected profile
  const profileResponse = await request(app)
    .get("/api/auth/me")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(profileResponse.status, 200);
  assert.equal(profileResponse.body.success, true);
  assert.equal(
    profileResponse.body.message,
    "Profile retrieved successfully"
  );

  const user = profileResponse.body.data.user;

  assert.equal(user.email, email);
  assert.equal(user.name, "Profile Test");
  assert.equal(user.role, "CUSTOMER");
  assert.equal("password" in user, false);
});
