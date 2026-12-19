
import express from 'express'

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
    res.status(200).json({
        message: "Server is running on port 5000"
    })
})

app.listen(3000, '0.0.0.0', () => {
    console.log("Server is running on port 3000")
})
