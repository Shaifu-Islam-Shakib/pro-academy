import dotenv from 'dotenv'
import mongoose from 'mongoose';
import fs from 'fs';
import express from 'express'
import {Movie} from '../model/movie.model.js';
dotenv.config({path:"./env"});
const app = express()
const movies = JSON.parse(fs.readFileSync('./data/movies.json','utf-8'))
const importData = () =>{
  console.log(movies)
}
if(process.argv[2] === '---import') {
    importData()
  }
async function connectDB() {
  try {
    const connectionInstance = await mongoose.connect(process.env.Mongo_URL)
  console.log('Database connected')
  } catch (e) {
    console.log(e.message)
    process.exit(1)
  }
}
connectDB().then(() =>{
  app.listen(8000,() =>{
  console.log('Server Started');
});
}).catch(e => {
  console.log(e.message)
})
