import express, {
    type NextFunction,
    type Request,
    type Response,
} from 'express'
import logger from './config/logger.js'
import type { HttpError } from 'http-errors'
import authRouter from './routes/auth.js'
import "reflect-metadata"

const app = express()

//aboce all command will run when image is building
// docker build -t auth-service:dev -f docker/dev/Dockerfile .

//async c

app.get('/', async (req, res) => {
    res.send('welcome to auth service')
})
console.log('Docker hot reload working!')

// app.post('/auth/register', (req: Request, res: Response) => {
//     res.status(201).send()
// })

app.use('/auth',authRouter)

//global error handler

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: HttpError, req: Request, res: Response, next: NextFunction) => {
    logger.error(err.message)
    const statusCode = err.statusCode || 500

    res.status(statusCode).json({
        errors: [
            {
                type: err.name,
                msg: err.message,
                path: '',
                location: '',
            },
        ],
    })
})

export default app
