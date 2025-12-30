import { Link,useNavigate } from "react-router-dom"
import { logout } from "../services/auth.service"

export default function Navbar({ user,set_user }){
  const navigate=useNavigate()

  const handle_logout=async()=>{
    try{await logout()}catch{}
    localStorage.removeItem("token")
    set_user(null)
    navigate("/login")
  }

  return(
    <div style={{
      background:"white",
      padding:"16px 24px",
      marginBottom:"24px",
      boxShadow:"0 4px 10px rgba(0,0,0,.05)",
      display:"flex",
      justifyContent:"space-between",
      alignItems:"center"
    }}>
      <strong>{user.full_name} · {user.role}</strong>

      <div style={{display:"flex",gap:"16px"}}>
        <Link to="/">Profile</Link>
        {user.role==="admin"&&<Link to="/admin">Admin</Link>}
        <button onClick={handle_logout}>Logout</button>
      </div>
    </div>
  )
}
