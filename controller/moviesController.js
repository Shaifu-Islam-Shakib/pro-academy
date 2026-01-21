/**import fs from 'fs'
const movies = JSON.parse(fs.readFileSync('./data/movies.json','utf-8'))
const validateBody = (req,res,next) =>{
  if(!req.body.name && !req.body.duration) {
    return res.status(400).json({
      status: "failed",
      message: "bad request"
    })
  }
  next()
}
const movieParam = (req,res,next,value) =>{
  const id = parseInt(value)
  if (isNaN(id)) {
    return res.status(400).json({
      status:'fail',
      message:'Bad request. Invalid No'
    })
  }
  let movie = movies.find(movie => movie.id === id);
  if (!movie) {
   return res.status(404).json({
      status:'Failed',
      message: 'Movie Not Found'
    });
  }
  next()
};
const getAllMovies = (req,res) =>{
  res.status(200).json({
    status: 'success',
    count:movies.length,
    data: {
      movies: movies
    }
  });
};
const getMovie = (req,res) => {
   const id = parseInt(req.params.id)
//   if (isNaN(id)) {
//     return res.status(400).json({
//       status:'fail',
//       message:'Bad request. Invalid No'
//     })
//   }
 const movie = movies.find(movie => movie.id === id);
//   if (!movie) {
//    return res.status(404).json({
//       status:'Failed',
//       message: 'Movie Not Found'
//     });
//   } else {
//     res.status(200).json({
//       status:'success',
//       data: {
//         movie:movie
//       }
//     });
//   }

res.status(200).json({
      status:'success',
       data: {
        movie:movie
      }
   });
}
const filterMovie = (req,res) => {
  const {query:{filter,value}} = req;
  if (!filter && !value) {
   return res.status(400).json({
      status:'success',
      data:{
        movies:movies
      }
    })
  }
  if (filter && value ) {
    const result = movies.filter(movie => movie[filter].includes(value));
      return res.status(200).json({
      status:'Success',
      data: {
        movie: result
      }
    })
  }
  res.status(200).json({
      status:'success',
       data: {
        movie:movies
      }
   });
    
};
const createMovie = (req,res) => {
  const newId = movies[movies.length - 1].id + 1;
 const newMovies = Object.assign({id:newId},req.body);
  
 movies.push(newMovies);
  
 fs.writeFile('./data/movies.json',JSON.stringify(movies),(err) =>{
    if(!err) {
      res.status(201).json({
        status:"success",
        data: {
          movie:newMovies
        }
      });
    } else {
      res.status(500).json({
        err:err.message
      });
    }
  });
};
const updateMovie = (req,res) => {
   let id = parseInt(req.params.id)
//   if (isNaN(id)) {
//     return res.status(400).json({
//       status:'fail',
//       message:'Bad request. Invalid No'
//     })
//   }
//   
 const movie = movies.find(movie => movie.id === id);
//   if (!movie) {
//   return res.status(404).json({
//       status:'Failed',
//       message:'Movie not found'
//     });
//   } 
  const index  = movies.indexOf(movie);
  const updateMovie = Object.assign(movie,req.body);
  
  movies[index] = updateMovie;
  
    fs.writeFile('./data/movies.json',JSON.stringify(movies),(err) =>{
    if (err) {
    res.status(500).json({
      status:'Failed',
      message:'There is a server side error'
    });
  } else {
    res.status(200).json({
      status:'Success',
      data:{
        movie:updateMovie
      }
    });
  }
  });
};
const deleteMovie = (req,res) => {
  const id = parseInt(req.params.id)
//   if (isNaN(id)) {
//     return res.status(400).json({
//       status:'fail',
//       message:'Bad request. Invalid No'
//     })
//   }
 const movie = movies.find(movie => movie.id === id);
//   if (!movie) {
//    return  res.status(404).json({
//       status: 'Failed',
//       message: 'Movies not Found'
//     });
//   }
  const index = movies.indexOf(movie);
  movies.splice(index,1);
  fs.writeFile('./data/movies.json',JSON.stringify(movies),(err) =>{
    if (!err) {
      res.status(404).json({
        status: 'success',
        data:{
          movie:null
        }
      });
    } else {
      res.status(500).json({
      status: 'Failed',
      message: 'There was a server side error'
    });
    }
  });
};

export {getAllMovies,getMovie,filterMovie,createMovie,updateMovie,deleteMovie,movieParam,validateBody}*/

import db from '../db/movieDB.js'
import { Movie } from '../model/movie.model.js'
import CustomError from '../utils/CustomError.js'

const movie = {}

movie.param = async (req, res, next, value) => {
  const id = parseInt(value)

  if (isNaN(id)) {
    return res.status(400).json({
      status: 'fail',
      message: 'Bad request. Invalid No'
    })
  }
  const datum = await Movie.find()
  const movie = datum.filter(data => data.id === id)
  if (Object.keys(movie).length === 0) {
  console.log('hello')
    const err = new CustomError('movie not found',404)
    return next(err)
  }
  next()
}
movie.getHighestRatedMovies = (req, res, next) => {
  req.query.limit = '5'
  req.query.sort = '-ratings'
  next()
}

movie.movieCreate = (req, res,next) => {
  db.createMovie(req, res,next)

}
movie.movieGetAll = (req, res,next) => {
  db.getAllMovie(req, res,next)
}
movie.movieGet = (req, res, next) => {
  const value = parseInt(req.params.id)
  db.getMovie(req, res, next, value)
}
movie.movieUpdate = (req, res,next) => {
  const value = parseInt(req.params.id)
  db.updateMovie(req, res,next,value)
}
movie.movieDelete = (req, res,next) => {
  const value = parseInt(req.params.id)
  db.deleteMovie(req, res,next, value)
}
movie.getStats = (req, res,next) => {
  db.getMovieStats(req, res,next)
}
movie.getGenres = (req, res,next) => {
  db.getMovieByGenres(req, res,next)
}
export default movie