const router = require("express").Router()
const userController = require("../controllers/UserController")

// router.get("/users",async(req,res)=>{
//     //logic
// })
//localhost:3000/users
router.get("/users",userController.getUsers)
//localhost:3000/user/6afbfe402efb2ff61bf998ae
router.get("/user/:id",userController.getUserById)

//localhost:3000/user
router.post("/user",userController.addUser)

module.exports = router
