require("dotenv").config()
const app=require("./src/app")
const connect_db=require("./src/config/db")

const PORT=process.env.PORT||5000

connect_db().then(()=>{
  app.listen(PORT,()=>console.log(`server running on ${PORT}`))
})