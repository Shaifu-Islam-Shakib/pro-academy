import mongoose from "mongoose";
//uncaughtException error handling

// process.on('uncaughtException',(err) => {
//   console.log(`Error: ${err.name} 
//                Message:${err.message}`)
//   console.log('Uncaught Exception error occured: server is going to closing')
//    process.exit(1)
// })

import app from './app.js';
async function connectDB() {
   // try {
      const connectionInstance = await mongoose.connect(process.env.Mongo_URL)
  console.log('Database connected')
    //} catch (e) {
      //console.log(e.message)
    //  process.exit(1)
   // }
}
connectDB().then(() => {
  app.listen(8000,() =>{
 console.log('Server Started');
});
}).catch(err => {
  console.log(err.message)
  process.exit(1)
})



//handling rejected promises
process.on('unhandledRejection',(err) => {
  console.log(`Error: ${err.name} 
               Message:${err.message}`)
  console.log('unhandledRejection error occured: server is going to closing')
process.exit(1)
})
