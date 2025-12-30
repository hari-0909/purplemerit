const User=require("../models/user.model")
const response=require("../utils/response")

exports.get_users=async(req,res,next)=>{
  try{
    const page=parseInt(req.query.page)||1
    const limit=10
    const skip=(page-1)*limit

    const users=await User.find()
      .select("-password")
      .skip(skip)
      .limit(limit)
      .sort({createdAt:-1})

    const total=await User.countDocuments()

    response.success(res,200,{
      users,
      pagination:{
        total,
        page,
        pages:Math.ceil(total/limit)
      }
    },"users fetched")
  }catch(err){
    next(err)
  }
}

exports.activate_user=async(req,res,next)=>{
  try{
    const user=await User.findByIdAndUpdate(
      req.params.id,
      {status:"active"},
      {new:true}
    ).select("-password")

    if(!user)
      throw response.error(404,"user not found")

    response.success(res,200,user,"user activated")
  }catch(err){
    next(err)
  }
}

exports.deactivate_user=async(req,res,next)=>{
  try{
    const user=await User.findByIdAndUpdate(
      req.params.id,
      {status:"inactive"},
      {new:true}
    ).select("-password")

    if(!user)
      throw response.error(404,"user not found")

    response.success(res,200,user,"user deactivated")
  }catch(err){
    next(err)
  }
}