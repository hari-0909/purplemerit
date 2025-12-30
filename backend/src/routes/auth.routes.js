const router=require("express").Router()
const controller=require("../controllers/auth.controller")
const auth=require("../middlewares/auth.middleware")

router.post("/signup",controller.signup)
router.post("/login",controller.login)
router.get("/me",auth,controller.me)
router.post("/logout",auth,controller.logout)

module.exports=router