const bookingService = require('../services/bookingService');

async function createBookingSchedule(req, res) {
    try {

        const booking = await bookingService.createBooking(req.body);

        return res.status(201).json({
            message: 'Booking created successfully',
            data: booking
        });
    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
}

module.exports = {
    createBookingSchedule
};