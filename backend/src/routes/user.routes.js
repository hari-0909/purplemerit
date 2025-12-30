const router=require("express").Router()
const auth=require("../middlewares/auth.middleware")
const controller=require("../controllers/user.controller")

router.use(auth)

router.get("/me",controller.get_profile)
router.put("/me",controller.update_profile)
router.put("/me/password",controller.change_password)

module.exports=router