const express = require('express')
const dotenv = require('dotenv')
const { MongoClient } = require('mongodb');
const bodyparser = require('body-parser')
const cors = require('cors')

dotenv.config()

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
client.connect();

// Database Name
const dbName = 'passop';
const app = express()
const port = 3000

app.use(bodyparser.json())
app.use(cors())

// Get all passwords
app.get('/', async (req, res) => {
    try {
        const db = client.db(dbName);
        const collection = db.collection('passwords');
        const findResult = await collection.find({}).toArray(); // Changed from {a: 3} to {}
        res.json(findResult)
    } catch (error) {
        console.error("Error fetching passwords:", error);
        res.status(500).json({error: "Failed to fetch passwords"});
    }
})

// Save a password
app.post('/', async (req, res) => { // Changed from app.get to app.post
    try {
        const password = req.body;
        const db = client.db(dbName);
        const collection = db.collection('passwords');
        const insertResult = await collection.insertOne(password);
        res.json({success: true, result: insertResult});
    } catch (error) {
        console.error("Error saving password:", error);
        res.status(500).json({error: "Failed to save password"});
    }
})

// Delete a password
app.delete('/', async (req, res) => {
    try {
        const { id } = req.body; // Expecting {id: "some-id"} in request body
        const db = client.db(dbName);
        const collection = db.collection('passwords');
        const deleteResult = await collection.deleteOne({ id: id }); // Delete by id
        res.json({success: true, result: deleteResult});
    } catch (error) {
        console.error("Error deleting password:", error);
        res.status(500).json({error: "Failed to delete password"});
    }
})

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`)
})