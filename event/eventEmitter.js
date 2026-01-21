
//dependency
import dotenv from 'dotenv';
import express from 'express';
import http from 'http';
import fs from 'fs';
import url from 'url'
import reUse from '../modules/reuse.js'
dotenv.config({path:"./env"});
import User from './User.js'
const app = express();
const myUser = new User()


let data = JSON.parse(fs.readFileSync('./data/personaData.json','utf-8'))

const html = fs.readFileSync('./template/index.html','utf-8')
  const productHtml = fs.readFileSync('./template/product.html','utf-8')
  const productDetailsHtml = fs.readFileSync('./template/details.html','utf-8')
  const result = data.map((product) => {
   return reUse(productHtml,product)
  })
  const output = result.join(' ')
  
  const server = http.createServer();
  server.on('request',(req,res) =>{
    const {query,pathname:path}= url.parse(req.url.toLocaleLowerCase(),true)
  //using pipe method..use only readavle stream
  
  const streamData = fs.createReadStream('./data/stream.txt','utf-8')
  //streamData.pipe(res)
   if (path === '/home'){
    res.end(html.replace('{{%content%}}','You are in home page'))
  }
  else if(path === '/personal') {
    res.end(html.replace('{{%content%}}','You are in personal data page'))
  }
  else if(path === '/product') {
    if(!query['id']) {
      let htmlResult = html.replace('{{%content%}}',output)
      res.end(htmlResult)
    } else {
      const singleProduct = data[query['id']]
     const response =  reUse(productDetailsHtml,singleProduct)
     const finalResponse = html.replace('{{%content%}}',response)
      res.end(finalResponse)
    }
    
  }
  else if(path === '/contact') {
    res.end(html.replace('{{%content%}}','You are in contact  page'))
  }
  else if(path === '/service') {
   // streamData.on('data',(chunk) => {
//       res.write(chunk)
// })
//     streamData.on('end',() =>{
//       res.end()
//     })

    streamData.pipe(res)
  }
  else {
    res.end(html.replace('{{%content%}}','Page not found'))
  }
  })
  myUser.on('customEvent',() =>{
    console.log('Its working')
  })
  myUser.on('customEvent',() =>{
    console.log('Its working very hard')
  })
  
  myUser.emit('customEvent')
server.listen(8000,() =>{
  console.log('Server Started')
});