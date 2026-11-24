const userSchema = require("../models/UserModel")

//localhost:3000/users
const getUsers = async(req,res)=>{
    //db.users.find()
    const users = await userSchema.find()
    res.json({
        message:"users found",
        data:users
    })

}
module.exports = {
    getUsers
}