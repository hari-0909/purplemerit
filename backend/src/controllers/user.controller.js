const bcrypt=require("bcrypt")
const User=require("../models/user.model")
const response=require("../utils/response")

exports.get_profile=async(req,res)=>{
  response.success(res,200,req.user,"profile fetched")
}

exports.update_profile=async(req,res,next)=>{
  try{
    const{full_name,email}=req.body

    if(!full_name||!email)
      throw response.error(400,"full name and email are required")

    const email_exists=await User.findOne({
      email,
      _id:{$ne:req.user._id}
    })

    if(email_exists)
      throw response.error(409,"email already exists")

    const user=await User.findByIdAndUpdate(
      req.user._id,
      {full_name,email},
      {new:true}
    ).select("-password")

    response.success(res,200,user,"profile updated")
  }catch(err){
    next(err)
  }
}

exports.change_password=async(req,res,next)=>{
  try{
    const{current_password,new_password}=req.body

    if(!current_password||!new_password)
      throw response.error(400,"both passwords are required")

    const user=await User.findById(req.user._id)

    const match=await bcrypt.compare(current_password,user.password)
    if(!match)
      throw response.error(401,"invalid current password")

    user.password=await bcrypt.hash(new_password,10)
    await user.save()

    response.success(res,200,null,"password updated")
  }catch(err){
    next(err)
  }
}