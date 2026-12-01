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

const getUserById  =async(req,res)=>{

    const id = req.params.id;
    //db.users.find({_id:id}) //[]
    const foundUser = await userSchema.findById(id)  //{}
    console.log(id)
    res.json({
        message:"user found by id",
        data:foundUser
    })


}

// const addUser = async(req,res)=>{

//     console.log("req.body...",req.body) //{} json object
//     //db.users.insertOne({})
//     //userSchema.insertOne(req.body)
//     const savedUser = await userSchema.insertOne(req.body)
//     res.json({
//         message:"data saved.",
//         data:savedUser
//     })


// }

//with try catch
const addUser = async(req,res)=>{

    console.log("req.body...",req.body) //{} json object
    //db.users.insertOne({})
    //userSchema.insertOne(req.body)
    try{
        const savedUser = await userSchema.insertOne(req.body)
        res.json({
            message:"data saved.",
            data:savedUser
        })
    }catch(err){
        res.json({
            message:"error while adding user",
            err:err
        })
    }    


}

const deleteUser = async(req,res)=>{

    //db.users.deleteOne({_id:"slkasnaaslasjknkla"})
    try{

        const userAfterDelete = await userSchema.findByIdAndDelete(req.params.id)
        res.json({
            message:"user deleted",
            data:userAfterDelete
        })

    }catch(err){
        res.json({
            message:"error while deleting user",
            err:err
        })
    }
}

module.exports = {
    getUsers,getUserById,
    addUser,deleteUser
}