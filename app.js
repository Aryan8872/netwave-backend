import express from "express"
import userroute from "./routes/userRoute.js"
import cors from "cors"
import dotenv from "dotenv"
import blogRoute from "./routes/blogRoute.js"
import { BlogStatus } from "./utils/types.js"
dotenv.config()
const app = express()
const port = 8080


app.use(cors())
app.use(express.json())
app.use(userroute,blogRoute)
app.listen(port,()=>{
    console.log(`server running at ${port}`)
})