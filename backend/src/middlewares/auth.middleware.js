const jwt=require("jsonwebtoken")
const User=require("../models/user.model")

module.exports=async(req,res,next)=>{
  try{
    const token=req.headers.authorization?.split(" ")[1]
    if(!token)throw{status:401,message:"unauthorized"}

    const decoded=jwt.verify(token,process.env.JWT_SECRET)
    const user=await User.findById(decoded.id).select("-password")

    if(!user||user.status==="inactive")
      throw{status:401,message:"account inactive"}

    req.user=user
    next()
  }catch(err){
    next(err)
  }
}