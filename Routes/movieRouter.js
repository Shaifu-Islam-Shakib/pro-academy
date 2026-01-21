import express from 'express';
// import {getAllMovies,getMovie,filterMovie,createMovie,updateMovie,deleteMovie,movieParam,validateBody} from '../controller/moviesController.js'
import movie from '../controller/moviesController.js'
import user from '../controller/authController.js'
const router = express.Router();
router.param('id',movie.param);
router.route('/movie-stats').get(movie.getStats)
router.route('/highest-rated').get(movie.getHighestRatedMovies,movie.movieGetAll)
router.route('/movie-by-genre/:genre').get(movie.getGenres)
router.route('/')
  .get(movie.movieGetAll)
  .post(movie.movieCreate);
router.route('/:id')
  .get(movie.movieGet)
  .patch(movie.movieUpdate)
  .delete(user.protect,user.strict('admin'),movie.movieDelete);
export default router;