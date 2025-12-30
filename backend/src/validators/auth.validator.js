const email_regex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/
const password_regex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

exports.validate_signup=(data)=>{
  const{full_name,email,password}=data
  if(!full_name||!email||!password)
    return"all fields are required"

  if(!email_regex.test(email))
    return"invalid email format"

  if(!password_regex.test(password))
    return"password must be at least 8 characters long and include uppercase, lowercase, number and special character"

  return null
}

exports.validate_login=(data)=>{
  const{email,password}=data
  if(!email||!password)
    return"email and password are required"

  if(!email_regex.test(email))
    return"invalid email format"

  return null
}