import express from 'express'
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
const port = 3000
app.get("/",(req,res)=>{
    res.send("App is working")
})
app.listen(port,(req,res)=>{
    console.log(`Server is running on port ${port}`)
})