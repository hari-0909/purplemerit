const router=require("express").Router()
const auth=require("../middlewares/auth.middleware")
const role=require("../middlewares/role.middleware")
const controller=require("../controllers/admin.controller")

router.use(auth,role("admin"))

router.get("/users",controller.get_users)
router.patch("/users/:id/activate",controller.activate_user)
router.patch("/users/:id/deactivate",controller.deactivate_user)

module.exports=router