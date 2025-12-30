const mongoose=require("mongoose")

module.exports=async()=>{
  try{
    await mongoose.connect(process.env.MONGO_URI)
    console.log("mongodb connected")
  }catch(err){
    console.error("mongodb connection failed")
    process.exit(1)
  }
}