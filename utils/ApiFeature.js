class ApiFeature {
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr
  }
  filter(queryObject) {
    let queryString = JSON.stringify(queryObject)
    queryString = queryString.replace(/\b(gt|gte|ls|lte)\b/g, (match) => `$${match}`)
    const queryObject1 = JSON.parse(queryString)
    this.query = this.query.find(queryObject1)
    return this
  }
  sort() {
    if (this.queryStr.sort) {
      const sortBy = this.queryStr.sort.split(',').join(' ')
      this.query = this.query.sort(sortBy)
    } else {
      this.query = this.query.sort('-createdAt')
    }

    return this
  }
  limitFields() {
    if (this.queryStr.fields) {
      const fields = this.queryStr.fields.split(',').join(' ')

      this.query = this.query.select(fields)
    } else {
      this.query = this.query.select('-__v')
    }
    return this
  }
  pagination() {
    const page = this.queryStr.page * 1 || 1;
    const limit = this.queryStr.limit * 1 || 10;

    const skip = (page - 1) * limit
    this.query = this.query.skip(skip).limit(limit)
     // if(this.queryStr.page) {
//         const movieCount =  Movie.countDocuments()
//        if (skip >= movieCount) {
//            throw new Error('this page is not found')
//          }
//      }
    return this
  }

}

 export default ApiFeature