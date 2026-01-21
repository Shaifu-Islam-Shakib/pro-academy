import fs from 'fs';
import { Schema, model } from 'mongoose';
const movieSchema = new Schema({
  id: {
    type: Number,
    unique: true
  },
  name: {
    type: String,
    trim: true,
    lowercase: true,
    required: [true, 'movie name required'],
    unique: true,
    index: true
    // maxlength:[100,'exceed 100 character'],
    // minlength:[20,'need atleast 20 character'],

  },
  description: {
    type: String,
    trim: true
  },
  duration: {
    type: Number,
    required: [true, 'duration is required'],
    trim: true
  },
  ratings: {
    type: Number,
    default: 1.00,
    // max:[10,'not exceed 10'],
    // min:[1,'atleast one']

    //custom validator
    validate: {
      validator: function (value) {
        return value >= 1 && value <= 10
      },
      //to access the value which provide by user in message we should use {VALUE}
      message: 'Rating {VALUE} should be contain brtween 1 and 10'
    }
  },
  totalRatings: Number,
  releaseDate: {
    type: Date
  },
  releaseYear: {
    type: Number,
    required: [true, 'release year is required']
  },
  genres: {
    type: [String],
    required: [true, 'Genres is required'],
    // enum:{
    //       values:['action','thriller'],
    //       message:'this genres doest exist'
    //     }
  },
  directors: {
    type: [String],
    required: [true, 'Director name is required']
  },
  actors: {
    type: [String],
    required: [true, 'Actors name is required']
  },
  coverImage: {
    type: String,
    required: [true, 'Image is required']
  },
  price: {
    type: Number,
    required: [true, 'price us required']
  },
  createdBy: String
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
}, { timestamps: true });
//virtual properties
movieSchema.virtual('durationInHours').get(function () {
  return `${this.duration / 60} Hours`;
});
//document middlewear
movieSchema.pre('save', function (next) {
  this.createdBy = 'Shakib';
  next();
});
movieSchema.post('save', function (doc, next) {
  const content = ` A new movie is ${doc.name} which is crated by ${doc.createdBy}`;
  fs.writeFileSync('./log/log.txt', content, { flag: 'a' }, (err) => {
    console.log(err.message);
  });
  next()
});
//query middlewear
movieSchema.pre('find', function (next) {
  this.find({ releaseDate: { $lte: Date.now() } })
  this.startTime = Date.now()
  next()
})
movieSchema.post('find', function (docs, next) {
  this.find({ releaseDate: { $lte: Date.now() } })
  this.endTime = Date.now()
  const timeConsume = this.endTime - this.startTime
  const content = ` Query took ${timeConsume / 1000}second`
  fs.writeFileSync('./log/log.txt', content, { flag: 'a' }, (err) => {
    console.log(err.message);
  });
  next()
});
//aggregation middlewear
movieSchema.pre('aggregate', function (next) {
  this.pipeline().unshift({ $match: { releaseDate: { $lte: new Date() } } })
  next()
})
const Movie = new model('Movie', movieSchema);
export { Movie };