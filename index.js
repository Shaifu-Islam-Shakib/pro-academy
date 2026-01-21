
//dependency
import dotenv from 'dotenv';
import http from 'http';
import fs from 'fs';
import url from 'url'
import reUse from './modules/reuse.js'

dotenv.config({path:"./env"});


let data = JSON.parse(fs.readFileSync('./data/personaData.json','utf-8'))

const html = fs.readFileSync('./template/index.html','utf-8')
  const productHtml = fs.readFileSync('./template/product.html','utf-8')
  const productDetailsHtml = fs.readFileSync('./template/details.html','utf-8')
  const result = data.map((product) => {
   return reUse(productHtml,product)
  })
  const output = result.join(' ')
  
  
  
const server = http.createServer((req,res) => {
  const {query,pathname:path}= url.parse(req.url.toLocaleLowerCase(),true)
  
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
    res.end(html.replace('{{%content%}}','You are in service  page'))
  }
  else {
    res.end(html.replace('{{%content%}}','Page not found'))
  }

    
});

server.listen(8000,() =>{
  console.log('Server Started')
});