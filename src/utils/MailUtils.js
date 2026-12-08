const mailer = require("nodemailer")

const mailSend = async(to,subject,text)=>{

    const transport = mailer.createTransport({
        auth:{
            pass:"",
            user:"pythonforsamir@gmail.com"
        },
        service:"gmail"
    })

    const mailOptions ={
        to:to,
        subject:subject,
        text:text
    }

    const mailResponse = await transport.sendMail(mailOptions)
    console.log("mail response..",mailResponse)

}

module.exports = mailSend