import express from 'express'
import dotenv from 'dotenv'
import connectdb from './config/db.config.js';
dotenv.config()
const app = express()
const port = process.env.PORT || 5000;
app.get('/',(req,res)=>{
    res.status(200).json({
        "message":"Welcome to redis learning"
    })
})
app.listen(port,(req,res)=>{
    connectdb()
    console.log(`Server is running on port ${port}`)
})