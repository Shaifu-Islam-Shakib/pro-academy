import {matchedData} from 'express-validator'
const createUser = (req,res) =>{
  // const {name,email,phone,password} = req.body;
//   const user = {
//     name,
//     email,
//     phone,
//     password
//   };
const data = matchedData(req)
  res.status(200).json({
    message:"user was created",
    data:{
      user:data
    }
  });
};
const loginUser = (req,res) =>{
  const {email,password} = req.body;
  if (email === 'shakib@gmail.com' && password === 'abcdefgh') {
    res.status(200).send('user login successfully')
  } else {
    res.status(400).send('password is incorrect')
  }
}
export { createUser ,loginUser};