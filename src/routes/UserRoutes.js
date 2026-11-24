const router = require("express").Router()
const userController = require("../controllers/UserController")

// router.get("/users",async(req,res)=>{
//     //logic
// })
//localhost:3000/users
router.get("/users",userController.getUsers)


module.exports = router