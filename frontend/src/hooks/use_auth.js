import{useState,useEffect}from"react"
import{get_me}from"../services/auth.service"

export default function use_auth(){
  const[user,set_user]=useState(null)
  const[loading,set_loading]=useState(true)

  useEffect(()=>{
    const token=localStorage.getItem("token")
    if(!token){
      set_loading(false)
      return
    }

    get_me()
      .then(res=>set_user(res.data.data))
      .catch(()=>localStorage.removeItem("token"))
      .finally(()=>set_loading(false))
  },[])

  return{user,set_user,loading}
}