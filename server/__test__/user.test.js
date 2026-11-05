
const request = require("supertest")
const app = require("../app")
const { sequelize } = require("../models")
const { hashPassword } = require("../helpers/bcrypt")

beforeAll(async () => {
    const user = [
        {
            username: "user1",
            email: "user1@gmail.com",
            password: hashPassword("12345"),
            createdAt: new Date(),
            updatedAt: new Date()
        }
    ]

    await sequelize.queryInterface.bulkInsert("Users", user)
})

afterAll(async () => {
    await sequelize.queryInterface.bulkDelete(
        "Users",
        null,
        { restartIdentity: true, truncate: true, cascade: true }
    )
})

describe("POST /register", () => {

    describe("POST /api/auth/register - succeed", () => {
        test("it should successfully registering a new user ", async () => {
            const body = { username: "user2", email: "user2@gmail.com", password: "12345"}

            const response = await request(app)
                .post("/api/auth/register")
                .send(body)

            expect(response.statusCode).toBe(201)
            expect(response.body).toHaveProperty("message")
            expect(response.body.data).toHaveProperty("username", "user2")
            expect(response.body.data).toHaveProperty("email", "user2@gmail.com")
        })
    })

    describe("POST /api/auth/register - failed", () => {

        test("it should return an error when username is missing", async () => {
            const body = { username: null, email: "user3@gmail.com", password: "12345"}

            const response = await request(app)
                .post("/api/auth/register")
                .send(body)

            expect(response.statusCode).toBe(400)
            expect(response.body).toHaveProperty("message")
        })

        test("it should return an error when email is missing", async () => {
            const body = { username: "user3", email: null, password: "12345"}

            const response = await request(app)
                .post("/api/auth/register")
                .send(body)

            expect(response.statusCode).toBe(400)
            expect(response.body).toHaveProperty("message")
        })

        test("it should return an error when password is missing", async () => {
            const body = { username: "user3", email: "user3@gmail.com", password: null}

            const response = await request(app)
                .post("/api/auth/register")
                .send(body)

            expect(response.statusCode).toBe(400)
            expect(response.body).toHaveProperty("message")
        })
    })
})

describe("POST /api/auth/login", () => {

    describe("POST /api/auth/login - succeed", () => {

        test("it should return an access token", async () => {
            const body = { email: "user1@gmail.com", password: "12345"}

            const response = await request(app)
                .post("/api/auth/login")
                .send(body)

            expect(response.statusCode).toBe(200)
            expect(response.body).toHaveProperty("access_token", expect.any(String))
        })
    })

    describe("POST /api/auth/login - failed", () => {

        test("it should return an error when email is missing", async () => {
            const body = { email: null, password: "12345"}

            const response = await request(app)
                .post("/api/auth/login")
                .send(body)

            expect(response.statusCode).toBe(400)
            expect(response.body).toHaveProperty("message")
        })

        test("it should return an error when password is missing", async () => {
            const body = { email: "user1@gmail.com", password: null }

            const response = await request(app)
                .post("/api/auth/login")
                .send(body)

            expect(response.statusCode).toBe(400)
            expect(response.body).toHaveProperty("message")
        })

        test("it should return an error when both email and password are missing", async () => {
            const body = { email: null, password: null}

            const response = await request(app)
                .post("/api/auth/login")
                .send(body)

            expect(response.statusCode).toBe(400)
            expect(response.body).toHaveProperty("message")
        })

        test("it should return an error when email does not exist", async () => {
            const body = { email: "unknown@gmail.com", password: "12345" }

            const response = await request(app)
                .post("/api/auth/login")
                .send(body)

            expect(response.statusCode).toBe(401)
            expect(response.body).toHaveProperty("message")
        })

        test("it should return an error when password is incorrect", async () => {
            const body = { email: "user1@gmail.com", password: "wrongpassword"}

            const response = await request(app)
                .post("/api/auth/login")
                .send(body)

            expect(response.statusCode).toBe(401)
            expect(response.body).toHaveProperty("message")
        })
    })
})
