function middlewear(fun) {
  return (req,res,next) => {
    console.log('i am nit internal function')
    fun(req)
    next()
  }
}
export default middlewear