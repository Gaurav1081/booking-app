const express = require('express');
const {
  createCarRental,
  getAllCarRentals,
  getCarRentalById,
  updateCarRental,
  deleteCarRental
} = require('../controllers/CarRentalController');

const router = express.Router();

// EXISTING ROUTES (updated to remove file upload middleware)
// CREATE - Post new car rental booking
router.post('/car-rentals', createCarRental);

// READ - Get all car rental bookings
router.get('/car-rentals', getAllCarRentals);

// READ - Get specific car rental booking by ID/bookingId/ticketId
router.get('/car-rentals/:id', getCarRentalById);

// UPDATE - Update car rental booking
router.put('/car-rentals/:id', updateCarRental);

// DELETE - Delete car rental booking
router.delete('/car-rentals/:id', deleteCarRental);

// NEW ROUTES FOR SEARCH COMPONENT COMPATIBILITY
// These use the same controllers but different endpoint paths that match what Search.js expects

// READ - Get all car rental bookings (Search component expects this endpoint)
router.get('/car-rental-bookings', getAllCarRentals);

// READ - Get specific car rental booking by ID/bookingId/ticketId (Search component expects this endpoint)
router.get('/car-rental-bookings/:id', getCarRentalById);

// MISSING ROUTE ADDED: Search by ticket ID for Search.jsx compatibility
router.get('/car-rental-bookings/search/:ticketId', getCarRentalById);

// UPDATE - Update car rental booking (Search component expects this endpoint)
router.put('/car-rental-bookings/:id', updateCarRental);

// DELETE - Delete car rental booking (Search component expects this endpoint)
router.delete('/car-rental-bookings/:id', deleteCarRental);

module.exports = router;