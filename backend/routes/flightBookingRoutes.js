const express = require('express');
const router = express.Router();
const {
  createFlightBooking,
  getAllFlightBookings,
  getFlightBookingById,
  searchFlightBookingByTicketId,
  updateFlightBooking,
  deleteFlightBooking,
  getBookingStats
} = require('../controllers/flightBookingController');

// POST - Create a new flight booking
router.post('/flight-bookings', createFlightBooking);

// GET - Get all flight bookings with pagination and filters
router.get('/flight-bookings', getAllFlightBookings);

// GET - Get booking statistics
router.get('/flight-bookings/stats', getBookingStats);

// GET - Search flight booking by ticket ID (must be before /:id route)
router.get('/flight-bookings/search/:ticketId', searchFlightBookingByTicketId);

// GET - Get a single flight booking by ID
router.get('/flight-bookings/:id', getFlightBookingById);

// PUT - Update a flight booking
router.put('/flight-bookings/:id', updateFlightBooking);

// DELETE - Delete a flight booking
router.delete('/flight-bookings/:id', deleteFlightBooking);

module.exports = router;