const express = require('express');
const MiscellaneousBookingController = require('../controllers/MiscellaneousBookingController');

const router = express.Router();

// Routes

// POST /api/miscellaneous-bookings - Create new miscellaneous booking
router.post('/miscellaneous-bookings', MiscellaneousBookingController.create);

// GET /api/miscellaneous-bookings - Get all miscellaneous bookings with pagination
router.get('/miscellaneous-bookings', MiscellaneousBookingController.getAll);

// GET /api/miscellaneous-bookings/:id - Get booking by ID
router.get('/miscellaneous-bookings/:id', MiscellaneousBookingController.getById);

// GET /api/miscellaneous-bookings/ticket/:ticketId - Get booking by ticket ID
router.get('/miscellaneous-bookings/ticket/:ticketId', MiscellaneousBookingController.getByTicketId);

// PUT /api/miscellaneous-bookings/:id - Update booking
router.put('/miscellaneous-bookings/:id', MiscellaneousBookingController.update);

// DELETE /api/miscellaneous-bookings/:id - Delete booking
router.delete('/miscellaneous-bookings/:id', MiscellaneousBookingController.delete);

module.exports = router;