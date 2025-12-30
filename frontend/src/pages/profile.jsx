import { useState } from "react"
import api from "../services/api"

export default function Profile({user}){
  const [full_name,set_full_name]=useState(user.full_name)
  const [email,set_email]=useState(user.email)
  const [current_password,set_current]=useState("")
  const [new_password,set_new]=useState("")
  const [message,set_message]=useState("")

  const update_profile=async e=>{
    e.preventDefault()
    try{
      await api.put("/users/me",{full_name,email})
      set_message("Profile updated successfully")
    }catch(err){
      set_message(err.response?.data?.message)
    }
  }

  const change_password=async e=>{
    e.preventDefault()
    try{
      await api.put("/users/me/password",{current_password,new_password})
      set_message("Password updated successfully")
      set_current("")
      set_new("")
    }catch(err){
      set_message(err.response?.data?.message)
    }
  }

  return(
    <div className="container">
      <div className="card">
        <h2>Profile</h2>
        {message&&<p className="success">{message}</p>}

        <form onSubmit={update_profile} style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          <h4>Edit Profile</h4>
          <input value={full_name} onChange={e=>set_full_name(e.target.value)} placeholder="Full Name"/>
          <input value={email} onChange={e=>set_email(e.target.value)} placeholder="Email"/>
          <button>Save</button>
        </form>
      </div>

      <div className="card" style={{marginTop:"24px"}}>
        <form onSubmit={change_password} style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          <h4>Change Password</h4>
          <input type="password" placeholder="Current Password" value={current_password} onChange={e=>set_current(e.target.value)}/>
          <input type="password" placeholder="New Password" value={new_password} onChange={e=>set_new(e.target.value)}/>
          <button>Change Password</button>
        </form>
      </div>
    </div>
  )
}
