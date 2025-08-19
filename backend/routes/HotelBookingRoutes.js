const express = require('express');
const {
  createHotelBooking,
  getAllHotelBookings,
  getHotelBookingById,
  getHotelBookingByTicketId,
  updateHotelBooking,
  deleteHotelBooking
} = require('../controllers/HotelBookingController');

const router = express.Router();

// Routes

// POST /api/hotel-bookings - Create a new hotel booking
router.post('/hotel-bookings', createHotelBooking);

// GET /api/hotel-bookings - Get all hotel bookings
router.get('/hotel-bookings', getAllHotelBookings);

// GET /api/hotel-bookings/:id - Get hotel booking by MongoDB ID
router.get('/hotel-bookings/:id', getHotelBookingById);

// GET /api/hotel-bookings/ticket/:ticketId - Get hotel booking by ticket ID
router.get('/hotel-bookings/ticket/:ticketId', getHotelBookingByTicketId);

// PUT /api/hotel-bookings/:id - Update hotel booking
router.put('/hotel-bookings/:id', updateHotelBooking);

// DELETE /api/hotel-bookings/:id - Delete hotel booking
router.delete('/hotel-bookings/:id', deleteHotelBooking);

module.exports = router;