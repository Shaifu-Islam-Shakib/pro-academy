import fs from 'fs';
const users = JSON.parse(fs.readFileSync('./data/user.json','utf-8'));

const userCopy = [...users];
const controller = {};
controller.getAllUser = (req,res) =>{
  const result = userCopy.map(user => { 
    
    delete user.password;
    return user;
  });
  res.status(200).json({
    status:'Success',
    data:{
      user:result
    }
  });
};

//create user
controller.createUser = (req,res) => {
  const newId = users[users.length - 1].id + 1;
  const user = Object.assign({id:newId},req.body);
  users.push(user);
  fs.writeFile('./data/user.json', JSON.stringify(users), (err) => {
    if(!err) {
      res.status(201).json({
        status:"success",
        data: {
          user: user
        }
      });
    } else {
      res.status(500).json({
        err:err.message
      });
    }
  })
};
controller.userParam = (req,res,next,value) => {
  const id = parseInt(value);
  if (isNaN(id)) {
    return res.status(400).json({
      status:'fail',
      message:'Bad request. Invalid No'
    });
  }
  const user = users.find(user => user.id === id);
  if (!user) {
    return res.status(404).json({
      status:"failed",
      message: 'user not found'
    })
  }
  next()
};
controller.getUser = (req,res) => {
  const id = parseInt(req.params.id);
  const user = userCopy.find(user => {
    if (user.id === id) {
      delete user.password
      return user
    }
  })
  res.status(200).json({
    status:'success',
    data:{
      user:user
    }
    
  })
};
controller.updateUser = (req,res) => {
  const id = parseInt(req.params.id);
  const user = users.find(user => user.id === id);
  const index = users.indexOf(user);
  const userUpdate = Object.assign(user,req.body);
  users[index] = userUpdate;
  fs.writeFile('./data/user.json',JSON.stringify(users),(err) => {
    if(!err) {
      res.status(200).json({
        status:"Success",
        data:{
          user: userUpdate
        }
      })
    } else {
      res.status(500).json({
        status:'failed',
        message:"there was a server side error"
      })
    }
  })
}
controller.deleteUser = (req,res) =>{
  const id = parseInt(req.params.id);
  const user = users.find(user => user.id === id);
  const index = users.indexOf(user)
  users.splice(index,1)
  fs.writeFile('./data/user.json',JSON.stringify(users),(err) => {
    if(!err) {
      res.status(200).json({
        status:"Success",
        data:{
          user: null
        }
      })
    } else {
      res.status(500).json({
        status:'failed',
        message:"there was a server side error"
      })
    }
  })
}


export default controller;




