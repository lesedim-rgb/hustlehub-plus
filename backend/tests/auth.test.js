process.env.JWT_SECRET = "test-secret-key";
process.env.JWT_EXPIRES_IN = "1h";

const request = require("supertest");

const app = require("../src/app");

describe("HustleHub+ API", () => {

    test("GET /api/health should return 200", async () => {
        const response = await request(app)
            .get("/api/health");

        expect(response.statusCode).toBe(200);

        expect(response.body.success).toBe(true);
    });

    test("POST /api/auth/register should reject invalid data", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "A",
                email: "invalid",
                password: "123"
            });

        expect(response.statusCode).toBe(400);

        expect(response.body.success).toBe(false);
    });

    test("GET /api/protected should reject missing JWT", async () => {
        const response = await request(app)
            .get("/api/protected");

        expect(response.statusCode).toBe(401);

        expect(response.body.success).toBe(false);
    });

});