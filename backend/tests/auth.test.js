const request = require("supertest");
const app = require("../src/app");
const mongoose = require("mongoose");
require("dotenv").config();

jest.setTimeout(20000);

let token;
let testEmail;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
});

afterAll(async () => {
  await mongoose.disconnect();
});

describe("Auth API Tests", () => {
  it("1️⃣ should signup a user with strong password", async () => {
    testEmail = `testuser_${Date.now()}@gmail.com`;

    const res = await request(app).post("/api/auth/signup").send({
      fullName: "Test User",
      email: testEmail,
      password: "StrongPass1",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBeDefined();
  });

  it("2️⃣ should NOT signup with weak password", async () => {
    const res = await request(app).post("/api/auth/signup").send({
      fullName: "Weak User",
      email: `weak_${Date.now()}@gmail.com`,
      password: "123456",
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBeDefined();
  });

  it("3️⃣ should login valid user", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: testEmail,
      password: "StrongPass1",
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();

    token = res.body.token;
  });

  it("4️⃣ should block access without token", async () => {
    const res = await request(app).get("/api/auth/me");
    expect(res.statusCode).toBe(401);
  });

  it("5️⃣ should logout authenticated user", async () => {
    const res = await request(app).post("/api/auth/logout");

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBeDefined();
  });
});
