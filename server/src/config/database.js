const { MongoClient } = require('mongodb');

let client;
let db;

async function connectDB() {
    try {

        client = new MongoClient(process.env.MONGODB_URI);

        await client.connect();

        db = client.db(process.env.DB_NAME);

        console.log('MongoDB connected successfully');

        return db;

    } catch (error) {
        console.error('MongoDB connection failed:', error);
        throw error;
    }
}

function getDB() {
    if (!db) {
        throw new Error('Database is not initialized');
    }

    return db;
}

module.exports = {
    connectDB,
    getDB
};