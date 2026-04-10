const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes will be mounted here
app.get('/api/health', (req, res) => res.json({ status: 'OK', message: 'Travel Planner API is running' }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/travel', require('./routes/travelRoutes'));
app.use('/api/itinerary', require('./routes/itineraryRoutes'));

// Global Error Handler
app.use(require('./middleware/errorMiddleware').errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`));
