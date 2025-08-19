const express = require('express');
const {
  createForexBooking,
  getAllForexBookings,
  getForexBookingById,
  updateForexBooking,
  deleteForexBooking
} = require('../controllers/ForexBookingController');

const router = express.Router();

// ========================================
// MAIN ROUTES (Remove forex-bookings prefix since it's already in app.js)
// ========================================

// POST /api/forex-bookings - Create new booking (no file upload middleware)
router.post('/', createForexBooking);

// GET /api/forex-bookings - Get all bookings
router.get('/', getAllForexBookings);

// GET /api/forex-bookings/search/:ticketId - Search by ticket ID (for Search.jsx)
router.get('/search/:ticketId', async (req, res) => {
  try {
    const { ticketId } = req.params;
    const ForexBooking = require('../models/ForexBooking');
    
    console.log(`Searching for forex booking with ticketId: ${ticketId}`);
    
    // First try to find by ticketId field
    let booking = await ForexBooking.findOne({ 
      ticketId: { $regex: new RegExp(ticketId, 'i') } 
    });
    
    // If not found, try by _id (in case ticketId is actually an ObjectId)
    if (!booking && ticketId.match(/^[0-9a-fA-F]{24}$/)) {
      booking = await ForexBooking.findById(ticketId);
    }
    
    // If still not found, try partial matches in other fields including bookingAgent
    if (!booking) {
      booking = await ForexBooking.findOne({
        $or: [
          { bookingId: { $regex: new RegExp(ticketId, 'i') } },
          { agentName: { $regex: new RegExp(ticketId, 'i') } },
          { bookingAgent: { $regex: new RegExp(ticketId, 'i') } }, // Added bookingAgent to search
          { travelerName: { $regex: new RegExp(ticketId, 'i') } }
        ]
      });
    }

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: `No forex booking found with ticket ID: ${ticketId}`
      });
    }

    // Ensure bookingType is set for Search.jsx compatibility
    const bookingWithType = {
      ...booking.toObject(),
      bookingType: booking.bookingType || 'forex'
    };

    res.json({
      success: true,
      data: bookingWithType
    });

  } catch (error) {
    console.error('Error searching forex booking:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while searching',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// GET /api/forex-bookings/:id - Get booking by ID
router.get('/:id', getForexBookingById);

// PUT /api/forex-bookings/:id - Update booking (no file upload middleware)
router.put('/:id', updateForexBooking);

// DELETE /api/forex-bookings/:id - Delete booking
router.delete('/:id', deleteForexBooking);

// ========================================
// REMOVED: File serving route (no longer needed)
// ========================================

module.exports = router;