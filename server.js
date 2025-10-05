// server.js
const express = require('express');
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

// ใช้ body-parser สำหรับอ่าน JSON จาก request body
app.use(bodyParser.json());

// MongoDB connection string
const uri = 'mongodb+srv://username:password@cluster0.2velf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
const client = new MongoClient(uri);

let gateUserCollection;

// เชื่อม MongoDB
async function connectDB() {
    try {
        await client.connect();
        const db = client.db('gate');
        gateUserCollection = db.collection('gateUser');
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('Failed to connect to MongoDB', err);
    }
}
connectDB();

// GET all users
app.get('/users', async (req, res) => {
    try {
        const users = await gateUserCollection.find({}).toArray();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});

// POST new user
app.post('/users', async (req, res) => {
    try {
        const newUser = req.body;
        const result = await gateUserCollection.insertOne(newUser);
        res.json({ message: 'User added', userId: result.insertedId });
    } catch (err) {
        res.status(500).json({ error: 'Failed to add user' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
