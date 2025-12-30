import { useEffect, useState } from "react"
import api from "../services/api"

export default function AdminDashboard(){
  const [users,set_users]=useState([])
  const [page,set_page]=useState(1)
  const [pages,set_pages]=useState(1)
  const [message,set_message]=useState("")

  const fetch_users=()=>{
    api.get(`/admin/users?page=${page}`)
      .then(res=>{
        set_users(res.data.data.users)
        set_pages(res.data.data.pagination.pages)
      })
  }

  useEffect(()=>{
    fetch_users()
  },[page])

  const update_status=async(id,action)=>{
    if(!window.confirm(`Are you sure you want to ${action} this user?`))return
    try{
      await api.patch(`/admin/users/${id}/${action}`)
      set_message(`User ${action}d successfully`)
      fetch_users()
    }catch(err){
      set_message(err.response?.data?.message)
    }
  }

  return(
    <div className="container">
      <div className="card">
        <h2>Admin Dashboard</h2>
        {message&&<p className="success">{message}</p>}

        <table style={{width:"100%",borderCollapse:"collapse",marginTop:"16px"}}>
          <thead>
            <tr style={{background:"#f1f5f9"}}>
              <th style={{padding:"10px",textAlign:"left"}}>Email</th>
              <th style={{padding:"10px"}}>Name</th>
              <th style={{padding:"10px"}}>Role</th>
              <th style={{padding:"10px"}}>Status</th>
              <th style={{padding:"10px"}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u=>(
              <tr key={u._id} style={{borderBottom:"1px solid #e5e7eb"}}>
                <td style={{padding:"10px"}}>{u.email}</td>
                <td style={{padding:"10px"}}>{u.full_name}</td>
                <td style={{padding:"10px"}}>{u.role}</td>
                <td style={{padding:"10px"}}>{u.status}</td>
                <td style={{padding:"10px"}}>
                  {u.status==="active"?(
                    <button style={{background:"#dc2626"}} onClick={()=>update_status(u._id,"deactivate")}>
                      Deactivate
                    </button>
                  ):(
                    <button style={{background:"#16a34a"}} onClick={()=>update_status(u._id,"activate")}>
                      Activate
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{marginTop:"16px",display:"flex",justifyContent:"center",gap:"12px"}}>
          <button disabled={page===1} onClick={()=>set_page(p=>p-1)}>Prev</button>
          <span>Page {page} of {pages}</span>
          <button disabled={page===pages} onClick={()=>set_page(p=>p+1)}>Next</button>
        </div>
      </div>
    </div>
  )
}
