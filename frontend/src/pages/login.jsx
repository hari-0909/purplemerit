import{useState}from"react"
import{login}from"../services/auth.service"
import{useNavigate,Link}from"react-router-dom"

export default function Login({set_user}){
  const[email,set_email]=useState("")
  const[password,set_password]=useState("")
  const[error,set_error]=useState("")
  const navigate=useNavigate()

  const submit=async e=>{
    e.preventDefault()
    try{
      const res=await login({email,password})
      localStorage.setItem("token",res.data.data.token)
      set_user(res.data.data.user)
      navigate("/")
    }catch(err){
      set_error(err.response?.data?.message)
    }
  }

  return(
    <div style={{display:"flex",justifyContent:"center",marginTop:"80px"}}>
      <form onSubmit={submit} className="card" style={{width:"380px",display:"flex",flexDirection:"column",gap:"14px"}}>
        <h2 style={{textAlign:"center"}}>Login</h2>
        {error&&<p className="error">{error}</p>}
        <input placeholder="Email" onChange={e=>set_email(e.target.value)}/>
        <input type="password" placeholder="Password" onChange={e=>set_password(e.target.value)}/>
        <button>Login</button>
        <p style={{textAlign:"center"}}>
          Don’t have an account? <Link to="/signup">Signup</Link>
        </p>
      </form>
    </div>
  )
}
