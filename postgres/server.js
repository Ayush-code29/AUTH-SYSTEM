import express from 'express'
import pg from 'pg'
const app = express()
// const {Pool} = pg
// const pool = new Pool({
//     host:"localhost",
//     port:5432,
//     database:'first',
//     password:'root',
//     user:'postgres'
// })
// pool.connect().then(()=>{
//     console.log("DB CONNECTED")
// })
// app.get("/",(req,res)=>{
//     res.status(200).json({
//         "message":"SERVER IS WORKING FINE"
//     })
// })
// app.listen(3000,(req,res)=>{
//     console.log("Server is running on port 3000")
// })