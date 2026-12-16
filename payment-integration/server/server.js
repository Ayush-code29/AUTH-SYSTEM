import express from 'express'
const app = express()
const port = 3000
app.length("/",(req,res)=>{
    res.send("App is working")
})
app.listen(port,(req,res)=>{
    console.log(`Server is running on port ${port}`)
})