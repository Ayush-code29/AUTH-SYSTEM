import express from 'express'
const app = express()
app.get("/",(req,res)=>{
    res.status(200).json({
        "message":"SERVER IS WORKING FINE"
    })
})
app.listen(3000,(req,res)=>{
    console.log("Server is running on port 3000")
})