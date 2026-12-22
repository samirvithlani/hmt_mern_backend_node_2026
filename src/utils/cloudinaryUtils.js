const cloudinary = require('cloudinary').v2;

const uploadToCloud = async(path)=>{

    cloudinary.config({
        api_key:"149447439981939",
        api_secret:"GAkVvR0PpdI4UQ-uyYunj8fE8dU",
        cloud_name:"dhye5fli7"
    })

    const response = await cloudinary.uploader.upload(path)
    return response;
}
module.exports = uploadToCloud