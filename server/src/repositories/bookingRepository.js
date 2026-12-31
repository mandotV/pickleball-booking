const { getDB } = require('../config/database');
//const { ObjectId } = require('mongodb'); -- to be used if using findById, update, or delete.

const COLLECTION_DATA = require('../constants/collection');


async function create(bookingData) {
    const db = getDB();

    const result = await db.collection(COLLECTION_DATA.BOOKING_COLLECTION).insertOne({
        name: bookingData.participantName,
        email: bookingData.email,
        createdAt: new Date()
    });

    return {
        _id: result.insertedId,
        name: bookingData.participantName,
        email: bookingData.email
    };
}

module.exports = {
    create
};