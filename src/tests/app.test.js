const request = require("supertest");
const app = require("../app")

describe("Task Manager API Tests", () => {

    test("GET /health should return status UP", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("UP");
    });

    test("GET /api/tasks should return an array", async () => {
        const response = await request(app).get("/api/tasks");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    test("POST /api/tasks should create a task", async () => {
        const response = await request(app)
            .post("/api/tasks")
            .send({
                title: "Learn Jenkins"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.title).toBe("Learn Jenkins");
        expect(response.body.completed).toBe(false);
    });

    test("POST /api/tasks should reject empty title", async () => {
        const response = await request(app)
            .post("/api/tasks")
            .send({});

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Title is required");
    });
});