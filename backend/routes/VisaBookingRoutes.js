const express = require('express');
const visaBookingController = require('../controllers/VisaBookingController');

const router = express.Router();

// Routes - No file upload middleware needed since we're using text inputs
router.post('/visa-bookings', visaBookingController.create);
router.get('/visa-bookings', visaBookingController.getAll);
router.get('/visa-bookings/:id', visaBookingController.getById);
router.get('/visa-bookings/ticket/:ticketId', visaBookingController.getByTicketId);
router.put('/visa-bookings/:id', visaBookingController.update);
router.delete('/visa-bookings/:id', visaBookingController.delete);

module.exports = router;