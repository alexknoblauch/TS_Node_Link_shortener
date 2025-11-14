/**
 * NODE MODULES
 */
import express, { json } from 'express'
import helmet from 'helmet'
import compression from 'compression'
import cookieParser from 'cookie-parser'
import cors from 'cors'

/**
 * CUSTOM MODULES
 */
import config from './config'
import logger from './lib/winston'

/**
 * Routes
 */
import router from './routes/index'


const app = express()


app.use(helmet())
app.use(compression({  threshold: 1024 }))
app.use(cookieParser())

/**
 * CORS
 */
const corsOptions: CorsOptions = {
  origin: true 
}
app.use(cors(corsOptions))
/**
 * JSON Body parse
 */
app.use(express.json())

/**
 * JSON URL Bodys Object
 */
app.use(express.urlencoded({extended: true}))

app.use(express.static(`${__dirname}/public`));              // PHP artisan storage equivalent

/**
 * Routes
 */
app.use('/', router)

/**
 * START SHUTDOWN
 */
const handleShutDown = async function(){
    try{
        //await disconnectDatabase()
        logger.info('server shut down')
        process.exit(0)
    } catch(err){
        logger.error('error during server shutdown')

        if (process.env.NODE_ENV === 'production') {
        process.exit(1)
        }
    }
}

process.on('SIGINT', handleShutDown)
process.on('SIGTERM', handleShutDown)


/**
 * START SERVER
 */
const serverStart = async function():Promise<void>{
    try{
        app.listen(config.PORT, () => {
            console.log(`Server lsiteing at port ${config.PORT}`)
        })
    } catch (err){
        console.log('error while starting the server')
    }
}
serverStart()


