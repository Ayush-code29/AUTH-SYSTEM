
import { configDotenv } from 'dotenv'
import express from 'express'
configDotenv()
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
    res.status(200).json({
        message: `server is running on ${process.env.server_name}`
    })
})

app.listen(3000, '0.0.0.0', () => {
    console.log("Server is running on port 3000")
})
