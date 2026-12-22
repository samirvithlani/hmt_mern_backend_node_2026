const cloudinary = require('cloudinary').v2;

const uploadToCloud = async(path)=>{

    cloudinary.config({
        api_key:"",
        api_secret:"",
        cloud_name:""
    })

    const response = await cloudinary.uploader.upload(path)
    return response;
}
module.exports = uploadToCloud