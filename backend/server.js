
import { v2 as cloudinary } from "cloudinary"
import cors from "cors"
import dns from "dns"
import "dotenv/config"
import express from "express"
import connectCloudinary from "./config/cloudinary.js"
import connectDB from "./config/mongodb.js"
import adminRouter from "./routes/adminRoute.js"
import doctorRouter from "./routes/doctorRoute.js"
import userRouter from "./routes/userRoute.js"

// dns server
dns.setServers(["8.8.8.8", "8.8.4.4"])

// app config
const app = express()
const port = process.env.PORT || 4000

connectDB()
connectCloudinary()

// Cloudinary API Test
cloudinary.api.ping()
    .then((result) => {
        console.log("Cloudinary API Test:", result)
    })
    .catch((error) => {
        console.log("Cloudinary API Error:", error.message)
        console.log("HTTP CODE:", error.http_code)
    })

// middlewares
app.use(express.json())
app.use(cors())

// api endpoints
app.use('/api/admin', adminRouter)
app.use('/api/doctor' , doctorRouter)
app.use('/api/user' , userRouter)


app.get('/', (req, res) => {
    res.send("API WORKING SUCCESSFULLY")
})

app.listen(port, () => console.log("server started :", port))
