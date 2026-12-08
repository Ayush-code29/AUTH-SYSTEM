import express from 'express'
import { configDotenv } from 'dotenv'
configDotenv()
const port = process.env.PORT || 3000;
const app = express()
app.get('/',(req,res)=>{
    return res.status(200).json({
        "message":"Hello from docker"
    })
})
app.listen(port,(req,res)=>{
    console.log("SERVER IS RUNNING ON ", port)
})