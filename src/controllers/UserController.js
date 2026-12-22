const userSchema = require("../models/UserModel")
const mailSend = require("../utils/MailUtils")
const uploadToCloud = require("../utils/cloudinaryUtils")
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
//single file uploading...
// const addUser = async(req,res)=>{

//     console.log("req.body...",req.body) //{} json object
//     //db.users.insertOne({})
//     //userSchema.insertOne(req.body)
//     console.log("file object -",req.file) //path access db..
//     try{
//         //const savedUser = await userSchema.insertOne(req.body)
//         //const savedUser = await userSchema.insertOne({...req.body,imageURL:req.file.path}) //server upliading..
//         const cloudinaryResponse = await uploadToCloud(req.file.path)
//         console.log("cloudinary Response",cloudinaryResponse)

//         const savedUser = await userSchema.insertOne({...req.body,imageURL:cloudinaryResponse.secure_url})
//         //await mailSend(savedUser.email,"WELCOME MAIL","WELCOME TO JOB OUR PORTAL")
//         res.json({
//             message:"data saved.",
//             data:savedUser
//         })
//     }catch(err){
//         console.log(err)
//         res.json({
//             message:"error while adding user",
//             err:err
//         })
//     }    


// }


//multipule file..
const addUser = async(req,res)=>{

    console.log("req.body...",req.body) //{} json object
    //db.users.insertOne({})
    //userSchema.insertOne(req.body)
    //console.log("file object -",req.file) //path access db..
    console.log("file objects -",req.files) //path access db.. multipule
    //req.files. ---> [] array
    try{
        
        //const cloudinaryResponse = await uploadToCloud(req.file.path)
        const cloudinaryResponse = await Promise.all(req.files.map((file)=>uploadToCloud(file.path)))
        console.log("cloudinary Response",cloudinaryResponse) //array..

        //get secure url from cloudryResponse array
        //[{..secure_url},{...},{..},{..}]
        const urls = cloudinaryResponse.map((file)=>file.secure_url) //urls []
        console.log("urls",urls)
        const savedUser = await userSchema.insertOne({...req.body,imageURL:cloudinaryResponse[0].secure_url,thumbnails:urls})
        //await mailSend(savedUser.email,"WELCOME MAIL","WELCOME TO JOB OUR PORTAL")
        res.json({
            message:"data saved.",
            data:savedUser
        })
    }catch(err){
        console.log(err)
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

const updateUser = async(req,res)=>{

    const id = req.params.id;
    const data = req.body;

    try{

        //const userafterupdate = await userSchema.findByIdAndUpdate(id,data)
        const userafterupdate = await userSchema.findByIdAndUpdate(id,data,{new:true}) //will return new updated object..
        res.json({
            message:"user updated.",
            data:userafterupdate
        })

    }catch(err){
        res.json({
            message:"error while updating user.",
            err:err
        })
    }


}

module.exports = {
    getUsers,getUserById,
    addUser,deleteUser,updateUser
}