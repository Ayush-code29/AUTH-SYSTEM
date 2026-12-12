import express from 'express'
import dotenv from 'dotenv'
import connectdb from './config/db.config.js';
import User from './model/user.model.js';
import Redis from 'ioredis';
import ratelimitter  from './middlewares/ratelimit.js';
import sendemail from './config/sendemail.config.js';
dotenv.config()
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
const port = process.env.PORT || 5000;

const redis = new Redis(process.env.REDIS_URL);

redis.on('connect', () => {
    console.log('Redis connected successfully!');
});

redis.on('error', (err) => {
    console.log('Redis error:', err.message);
});
app.get('/',(req,res)=>{
    res.status(200).json({
        "message":"Welcome to redis learning"
    })
})
app.post('/create-user',async (req,res)=>{
    const {name,email,password} = req.body;
    await redis.del("user:all")
    const user = await User.create({name,email,password})
    await sendemail()

    return res.status(200).json({"message":"User created successfully"})
})
app.get('/get-all',async(req,res)=>{
    const user = await User.find({})
    return res.json(user)
})
app.get('/get-redis-db', ratelimitter ,async(req,res)=>{
    const cached = await redis.get("user:all")
    if(cached){
        return res.status(200).json(JSON.parse(cached))
    }
    const user = await User.find({})
    await redis.set("user:all",JSON.stringify(user))
    return res.status(200).json(user)
})
app.post('/send-otp',async (req,res)=>{
    const {email} = req.body;
    const otp = Math.floor(100000+Math.random()*900000).toString()
    await redis.set(`otp:${email}`,otp,"EX",300)
    return res.status(200).json({otp})
    
})
app.post('/verify-otp',async (req,res)=>{
    const {email,otp} = req.body;
    const cachedotp = await redis.get(`otp:${email}`)
    if(!cachedotp){
        return res.status(400).json({"message":"OTP NOT FOUND OR HAS BEEN EXPIRED"})
    }
    if(otp!=cachedotp){
        return res.status(400).json({"message":"Otp is incorrect"})
    }
    return res.status(200).json({"message":"otp verified successfully"})
    
})
export default redis

app.listen(port,(req,res)=>{
    connectdb()
    console.log(`Server is running on port ${port}`)
})
// without redis time taken is 206ms
// Time taken during redis get is 7ms
// time taken without queue is 5.8 seconds