const express = require('express');
const router = express.Router();

const {
  createAirportTransfer,
  getAllAirportTransfers,
  getAirportTransferById,
  getAirportTransferByTicketId,
  updateAirportTransfer,
  deleteAirportTransfer
} = require('../controllers/AirportTransferController');

// ========================================
// MAIN ROUTES
// ========================================

// POST /api/airport-transfer - Create new airport transfer booking
router.post('/airport-transfer', createAirportTransfer);

// GET /api/airport-transfers - Get all airport transfer bookings with pagination
router.get('/airport-transfers', getAllAirportTransfers);

// GET /api/airport-transfers/:id - Get airport transfer by MongoDB ID
router.get('/airport-transfers/:id', getAirportTransferById);

// GET /api/airport-transfers/ticket/:ticketId - Get airport transfer by ticket ID
router.get('/airport-transfers/ticket/:ticketId', getAirportTransferByTicketId);

// PUT /api/airport-transfers/:id - Update airport transfer booking
router.put('/airport-transfers/:id', updateAirportTransfer);

// DELETE /api/airport-transfers/:id - Delete airport transfer booking
router.delete('/airport-transfers/:id', deleteAirportTransfer);

// ========================================
// ADDITIONAL ROUTES FOR SEARCH.JSX COMPATIBILITY
// ========================================

// GET /api/airport-transfer-bookings - Alternative endpoint for Search.jsx compatibility
// This maps to the same controller as /api/airport-transfers
router.get('/airport-transfer-bookings', getAllAirportTransfers);

// GET /api/airport-transfer-bookings/:id - Get by ID for Search.jsx compatibility
// This maps to the same controller but matches the naming convention Search.jsx expects
router.get('/airport-transfer-bookings/:id', getAirportTransferById);

// GET /api/airport-transfer-bookings/search/:ticketId - Search by ticket ID for Search.jsx
// This provides a dedicated search endpoint that Search.jsx expects
router.get('/airport-transfer-bookings/search/:ticketId', getAirportTransferByTicketId);

// PUT /api/airport-transfer-bookings/:id - Update endpoint for Search.jsx compatibility
router.put('/airport-transfer-bookings/:id', updateAirportTransfer);

// DELETE /api/airport-transfer-bookings/:id - Delete endpoint for Search.jsx compatibility
router.delete('/airport-transfer-bookings/:id', deleteAirportTransfer);

// ========================================
// SEARCH-SPECIFIC ROUTES
// ========================================

// GET /api/airport-transfer-bookings/ticket/:ticketId - Alternative ticket search endpoint
router.get('/airport-transfer-bookings/ticket/:ticketId', getAirportTransferByTicketId);

module.exports = router;