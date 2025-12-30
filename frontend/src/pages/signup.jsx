import{useState}from"react"
import{signup}from"../services/auth.service"
import{useNavigate,Link}from"react-router-dom"

export default function Signup(){
  const[form,set_form]=useState({})
  const[error,set_error]=useState("")
  const navigate=useNavigate()

  const submit=async e=>{
    e.preventDefault()
    try{
      await signup(form)
      navigate("/login")
    }catch(err){
      set_error(err.response?.data?.message)
    }
  }

  return(
    <div style={{display:"flex",justifyContent:"center",marginTop:"80px"}}>
      <form onSubmit={submit} className="card" style={{width:"380px",display:"flex",flexDirection:"column",gap:"14px"}}>
        <h2 style={{textAlign:"center"}}>Signup</h2>
        {error&&<p className="error">{error}</p>}
        <input placeholder="Full Name" onChange={e=>set_form({...form,full_name:e.target.value})}/>
        <input placeholder="Email" onChange={e=>set_form({...form,email:e.target.value})}/>
        <input type="password" placeholder="Password" onChange={e=>set_form({...form,password:e.target.value})}/>
        <button>Signup</button>
        <p style={{textAlign:"center"}}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  )
}
