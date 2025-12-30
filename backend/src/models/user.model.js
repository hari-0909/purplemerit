const mongoose=require("mongoose")

const user_schema=new mongoose.Schema({
  full_name:{type:String,required:true},
  email:{type:String,required:true,unique:true},
  password:{type:String,required:true},
  role:{type:String,enum:["admin","user"],default:"user"},
  status:{type:String,enum:["active","inactive"],default:"active"},
  last_login:{type:Date}
},{timestamps:true})

module.exports=mongoose.model("User",user_schema)