import app from "./app.js";
import { Config } from "./config/index.js";
import logger from "./config/logger.js";

console.log(Config.PORT);

const startServer=()=>{

   const PORT=Config.PORT||5501


    try {
        app.listen(PORT,( )=>{
 
          logger.error('linstening error log' )
          logger.info('linstening on port',{port:PORT})
           
        })
    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}


startServer()
