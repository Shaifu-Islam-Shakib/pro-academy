//dependency
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import morgan from 'morgan'
import cors from 'cors';
import middlewear from './middlewear/middlewear.js'
import movieRouter from './Routes/movieRouter.js'
import userRouter from './Routes/userRouter.js'
import testRouter from './Routes/testRoute.js'
import CustomError from './utils/CustomError.js'
import {globalErrorControler} from './controller/errorController.js'
import authRouter from './Routes/authRoute.js'

dotenv.config({path:"./env"});
const app = express();
app.use(cors({
  origin:process.env.CORS_ORIGIN,
  credentials:true
}));
app.use(express.json({limit:"16kb"}));
app.use(express.urlencoded({extended:true,limit:"16kb"}));
app.use(morgan('dev'))
//app.use(middlewear(innerFun))

//movies route
app.use('/api/v1/movies',movieRouter);
//auth Routes
app.use('/api/v1/users',authRouter)
//user routes
//app.use('/api/v1/users',userRouter)
//test routes
app.use('/test',testRouter)
function innerFun(a) {
  console.log(a.params)
  console.log('i am inner function')
}


//default routes
app.all('*',(req,res,next) =>{
  // res.status(404).json({
//     status:'fail',
//     message:`Can't find ${req.originalUrl} in the server`
//   })

// const err = new Error('This page is not found')
// err.status ='fail'
// err.statusCode = 404;
const err = new CustomError('This page is not found',404)
next(err)
})


//global error handling middlewear
app.use(globalErrorControler)
export default app
