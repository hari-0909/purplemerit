exports.success=(res,status,data,message)=>{
  res.status(status).json({
    success:true,
    message,
    data
  })
}

exports.error=(status,message)=>{
  return{status,message}
}