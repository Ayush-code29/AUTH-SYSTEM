import express from 'express'
import dotenv from 'dotenv'
import connectdb from './config/db.config.js';
import User from './model/user.model.js';
dotenv.config()
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
const port = process.env.PORT || 5000;
app.get('/',(req,res)=>{
    res.status(200).json({
        "message":"Welcome to redis learning"
    })
})
app.post('/create-user',async (req,res)=>{
    const {name,email,password} = req.body;
    const user = await User.create({name,email,password})
    return res.status(200).json({"message":"User created successfully"})
})
app.get('/get-all',async(req,res)=>{
    const user = await User.find({})
    return res.json(user)
})
app.listen(port,(req,res)=>{
    connectdb()
    console.log(`Server is running on port ${port}`)
})
// without redis time taken is 206ms