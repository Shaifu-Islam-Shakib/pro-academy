//app.all() method take all the request..ex:post,get delete,patch etc..it should be used as last url

// multiple parameter thakle tahole.sob gular value dite hbe otherwise error dibe
// multiple parameter theke kono akta paramrter ke optional korte chai tahile setar pore ? dite hbe (route configure korar somoy) ex: app.get('api/v1/movies/:id/:name/:id?')
//express.Router() middlewear return kore
//route.param() is a special type of middlewear which take req,res,next,value as a parameter and uses only in case of route paramter

//environment variable is a global variable use to define on which node is running
//run script through commanad line,current directory is called root directory

//command line theke specific kono function run korte chaile use korte hbe:command-line: node data/data.js ---import // node -r dotenv/config --experimental-json-modules data/importDev-data.js ---import
//if(process.argv) {import()}
//mongoose sort method is a querry method
//jdi amra mongoose method(Movie.find) er age await keyword ta na likhi tahole seta query object return kore..r jdi await likhi tahole seta result(document) return kore
//kono akta field show korte na chaile tahole seta age - dite hbe..either includes those fields in the query which want to show or only excludes thos field want to hide

/**
 document middlewear
 * save event will be applicable for only save() or create() method
 * as it is a middlewear ,next() must be called
 * here this refers to document
 */
 /**
  query middlewear
  *here this refers to query object
  * the biggest difference between document and query middlewear is 
  */
  
  /**
   aggregation middlewear
   *here this refers to aggregate object
   * this.pipeline() provide an array
   */
   
/**
    //data validators
 * incase of string.it should be maxlength and minlength
 * incase of number.it should be max and min
 * not accepting others word but shuld be chosed from the word which we given .for that we should use :  enum:{
      value:['action','thriller'],
      message:'this genres doest exist'
    }
 */   
 
 /**
  custom validator
  * if we use this keyword in the function ,thrn the validator only work for creating new document not for updating document
  */
  
  //all that error occured in synchronoud code that ate not handled anywhere are called uncaught exception
  //which error occures in sychronous code ,such error are called exception
  //in case of unhadledRejection,closing seerver is optional but incaelse of uncaughtException,closing server is necessary
  //uncaughtException event should be top of the code
  //all that error occures un the express are handle by global error handling middlewear
  
  //instance method available on all document in collection