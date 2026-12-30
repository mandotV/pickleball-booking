const bookingRepository = require('../repositories/bookingRepository');

async function createBooking(bookingData){
    if(!bookingData.participantName || !bookingData.email){
        throw new Error('Name and email are required.');
    }

    return await bookingRepository.create(bookingData);
}

module.exports = {
    createBooking
};