import 'dotenv/config'

import express from 'express'
import { MongoClient } from 'mongodb'

// assign connection string from .env
const connectionString = process.env.MONGO_URI

// create MongoDB client
const client = new MongoClient(connectionString)

// create express app
const app = express()

// server port
const port = 3001

// track connection status
let dbConnected = false

// async function to connect
async function run() {
    try {
        await client.connect()

        // verify connection
        await client.db("admin").command({ ping: 1 })

        console.log("Connected successfully to MongoDB!")

        dbConnected = true

    } catch (error) {

        console.error("Database connection failed:", error)

        dbConnected = false
    }
}

// run connection
run()

// required GET route
app.get('/', (req, res) => {

    if (dbConnected) {
        res.json({ message: "Successfully connected to the database!" })
    } else {
        res.status(500).json({ message: "Failed to connect to the database." })
    }

})

// start server
app.listen(port, () => {
    console.log(`Listening on port: ${port}`)
})