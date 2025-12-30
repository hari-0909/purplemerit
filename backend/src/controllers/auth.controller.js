const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const User=require("../models/user.model")
const{validate_signup,validate_login}=require("../validators/auth.validator")
const response=require("../utils/response")

const generate_token=(id)=>{
  return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN})
}

exports.signup=async(req,res,next)=>{
  try{
    const error=validate_signup(req.body)
    if(error)throw response.error(400,error)

    const{full_name,email,password}=req.body

    const existing_user=await User.findOne({email})
    if(existing_user)
      throw response.error(409,"email already exists")

    const hashed_password=await bcrypt.hash(password,10)

    const user=await User.create({
      full_name,
      email,
      password:hashed_password
    })

    const token=generate_token(user._id)

    response.success(res,201,{
      token,
      user:{
        id:user._id,
        full_name:user.full_name,
        email:user.email,
        role:user.role
      }
    },"signup successful")
  }catch(err){
    next(err)
  }
}

exports.login=async(req,res,next)=>{
  try{
    const error=validate_login(req.body)
    if(error)throw response.error(400,error)

    const{email,password}=req.body

    const user=await User.findOne({email})
    if(!user)
      throw response.error(401,"invalid credentials")

    if(user.status==="inactive")
      throw response.error(403,"account inactive")

    const match=await bcrypt.compare(password,user.password)
    if(!match)
      throw response.error(401,"invalid credentials")

    user.last_login=new Date()
    await user.save()

    const token=generate_token(user._id)

    response.success(res,200,{
      token,
      user:{
        id:user._id,
        full_name:user.full_name,
        email:user.email,
        role:user.role
      }
    },"login successful")
  }catch(err){
    next(err)
  }
}

exports.me=async(req,res)=>{
  response.success(res,200,req.user,"current user fetched")
}

exports.logout=async(req,res)=>{
  response.success(res,200,null,"logout successful")
}