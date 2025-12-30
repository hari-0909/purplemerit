const request=require("supertest")
const app=require("../src/app")
const mongoose=require("mongoose")

let token

afterAll(async()=>{
  await mongoose.connection.close()
})

describe("Auth Flow",()=>{

  test("signup success",async()=>{
    const res=await request(app)
      .post("/api/auth/signup")
      .send({
        full_name:"Test User",
        email:"unit@test.com",
        password:"Strong@123"
      })

    expect(res.statusCode).toBe(201)
    expect(res.body.success).toBe(true)
    token=res.body.data.token
  })

  test("login success",async()=>{
    const res=await request(app)
      .post("/api/auth/login")
      .send({
        email:"unit@test.com",
        password:"Strong@123"
      })

    expect(res.statusCode).toBe(200)
  })

  test("login failure wrong password",async()=>{
    const res=await request(app)
      .post("/api/auth/login")
      .send({
        email:"unit@test.com",
        password:"Wrong@123"
      })

    expect(res.statusCode).toBe(401)
  })

  test("protected route blocked without token",async()=>{
    const res=await request(app).get("/api/auth/me")
    expect(res.statusCode).toBe(401)
  })

  test("protected route works with token",async()=>{
    const res=await request(app)
      .get("/api/auth/me")
      .set("Authorization",`Bearer ${token}`)

    expect(res.statusCode).toBe(200)
  })
})