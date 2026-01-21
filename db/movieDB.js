import {Movie} from '../model/movie.model.js';
import ApiFeature from '../utils/ApiFeature.js'
import asyncErrorHandler from '../errorHandling/asyncErrorHandler.js'
const db = {}

 
db.createMovie = asyncErrorHandler(async (req,res) =>{
  
    
    // const data = new Movie(req.body)
//     const movie = await data.save()
    const movie = await Movie.create(req.body)
    res.status(201).json({
    status:"success",
    data:{
      movie
    }
  })

})

 db.getAllMovie = asyncErrorHandler( async (req,res) =>{
  
    //excluding query object properties
    const queryObject = {...req.query}
    
    const excludesProperties =["sort","page","fields","limit"]
    excludesProperties.forEach(el =>{
      delete queryObject[el]
    })
    const feature = new ApiFeature(Movie.find(),req.query).filter(queryObject).sort().limitFields().pagination()
    
    //advanced filtering logic
   /**let  queryString = JSON.stringify(req.query)
        queryString = queryString.replace(/\b(gt|gte|ls|lte)\b/g,(match) =>`$${match}`)
  const queryObject1 = JSON.parse(queryString)
  const movies =  Movie.find(queryObject1)*/
  
  
  //sort logic
  /*if (req.query.sort) {
    const sortBy = req.query.sort.split(',').join(' ')
    
    query = query.sort(sortBy)
  } else {
    query = query.sort('-createdAt')
  }*/
  //limit logic
  /**if(req.query.fields) {
    const fields = req.query.fields.split(',').join(' ')
    
    query = query.select(fields)
  } else {
   query = query.select('-__v')
  }
  */
  //pagination logic
 /** const page = req.query.page *1 || 1;
  const limit = req.query.limit*1 || 10;
  
  const skip = (page -1)*limit
  query = query.skip(skip).limit(limit)
  if(req.query.page) {
    const movieCount = await Movie.countDocuments()
    if (skip >= movieCount) {
      throw new Error('this page is not found')
    }
  }
  */
  const movies = await feature.query
  
    res.status(201).json({
    status:"success",
    length:movies.length,
    data:{
      movies
    }})

})

 db.getMovie = asyncErrorHandler( async (req,res,next,value) =>{
  
  // try {
  const movie = await Movie.find({id:value})
  
      res.status(201).json({
    status:"success",
    data:{
      movie
    }})
    
    
//   } catch (e) {
//     res.status(400).json({
//       status:'fail',
//       message: e.message
//     })
//   }
})

 db.updateMovie = asyncErrorHandler(async (req,res,value) =>{
  
  // try {
    const movie = await Movie.updateOne({id:value} ,{$set:req.body},{runvalidators:true})
    
    res.status(201).json({
    status:"success",
    message:"Data updated successfully"
    })
//   } catch (e) {
//     
//     res.status(400).json({
//       status:'fail',
//       message: e.message
//     })
//   }
  
});
 db.deleteMovie = asyncErrorHandler (async (req,res,next,value) =>{
   // try {
   console.log(value)
     const deleteMovie = await Movie.deleteOne({id:value})
     res.status(201).json({
       status:'success',
       message:"movie deleted successfully"
     })
//    } catch (e) {
//      res.status(400).json({
//       status:'fail',
//       message: e.message
//     })
//    }
 })
 
 //aggregation with match and group
 db.getMovieStats =asyncErrorHandler( async (req,res) =>{
   // try {
     let stats = await Movie.aggregate([
     {$match:{ratings:{$gte:7}}},
     {$group:{
       _id:"$releaseYear",
       avgRatings:{$avg:"$ratings"},
       totalPrice:{$sum:"$price"},
       avgPrice:{$avg:"$price"},
       maxPrice:{$max:"$price"},
       minPrice:{$min:"$price"},
       //count movie
       totalMovie:{$sum:1}
     } },
     {$sort:{minPrice:1}}
     ])
     res.status(200).json({
       status:"success",
       count:stats.length,
       data:{
         movie:stats
       }
     })
//    } catch (e) {
//      res.status(400).json({
//       status:'fail',
//       message: e.message
//     })
//    }
 })
  //aggregation with unwind and project
  db.getMovieByGenres =asyncErrorHandler (async (req,res) =>{
    // try {
      const genre = req.params.genre
      const movies = await Movie.aggregate([
      {$unwind:"$genres"},
      {$group:{
        _id:"$genres",
        count:{$sum:1},
        movies:{$push:"$name"}
      }},
      {$addFields:{genre:"$_id"}},
      {$project:{
        _id:0
      }},
      {$sort:{
        count:-1
      }},
      {$match:{genre:genre}}
      ])
      res.status(200).json({
       status:"success",
       count:movies.length,
       data:{
         movie:movies
       }
     })
//     } catch (e) {
//       res.status(400).json({
//       status:'fail',
//       message: e.message
//     })
//     }
      
  })
export default db;