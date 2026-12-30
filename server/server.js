require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { connectDB } = require('./src/config/database');
const bookingRoutes = require('./src/routes/bookingRoutes');

const app = express();
const PORT = process.env.PORT || 3000;


// Middleware
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());


// Health Check
app.get('/api/health', (req, res) => {
    res.json({
        message: 'Pickled Booking API is running!'
    });
});


// Routes
app.use('/api/booking', bookingRoutes);


// Start server
async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log('Express server is running');
        });

    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

startServer();