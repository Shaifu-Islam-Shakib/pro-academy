import nodemailer from 'nodemailer'
const sendMail= async (option) =>{
  
  //create transporter
  const transporter = nodemailer.createTransport({
    host:process.env.Mail_HOST,
    port:process.env.MAIL_PORT,
    auth:{
      user:process.env.MAIL_USERNAME,
      pass:process.env.MAIL_PASSWORD
    }
  })
  
  //define email option
  const emailOption = {
    from:'Shaiful Islam Shakib<mdshakib265987@gmail.com>',
    to:option.email,
    subject:option.subject,
    text:option.message
  }
  
  //send the email
 await transporter.sendMail(emailOption)
}
export default sendMail