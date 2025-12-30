const express=require("express")
const cors=require("cors")
const error_middleware=require("./middlewares/error.middleware")
const user_routes=require("./routes/user.routes")
const auth_routes=require("./routes/auth.routes")
const admin_routes=require("./routes/admin.routes")

const app=express()

app.use(cors())
app.use(express.json())
app.use("/api/users",user_routes)
app.use("/api/auth",auth_routes)
app.use("/api/admin",admin_routes)

app.use(error_middleware)

module.exports=app