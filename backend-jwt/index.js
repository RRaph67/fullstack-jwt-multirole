import express from 'express'
import db from './config/Database.js'
import router from './routes/UserRout.js'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import AuthRout from './routes/AuthRout.js'
import UserRout from './routes/UserRout.js'
import User from './models/UserModel.js'

dotenv.config()
const app = express()

app.use(cors({ credentials: true, origin: 'http://localhost:5173' }))
app.use(cookieParser())
app.use(express.json())
app.use(router)

app.use(AuthRout)
app.use(UserRout)

const startServer = async () => {
    try {
        await db.authenticate()
        console.log("DB Connected...")

        // sinkronisasi model
        // await db.sync({ alter: true })

        app.listen(5000, () => console.log('Server running at port 5000'))
    } catch (err) {
        console.error("DB connection failed:", err)
    }
}

startServer()
