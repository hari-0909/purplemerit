import api from "./api"

export const signup=data=>api.post("/auth/signup",data)
export const login=data=>api.post("/auth/login",data)
export const get_me=()=>api.get("/auth/me")
export const logout=()=>api.post("/auth/logout")