const ForexBooking = require('../models/ForexBooking');

// Create a new forex booking
const createForexBooking = async (req, res) => {
  try {
    const bookingData = { ...req.body };
    
    // No file upload handling needed anymore

    // Parse documents if it's a string (from FormData)
    if (typeof bookingData.documents === 'string') {
      try {
        bookingData.documents = JSON.parse(bookingData.documents);
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: 'Invalid documents format'
        });
      }
    }

    // Convert string numbers to actual numbers
    if (bookingData.amount) {
      bookingData.amount = parseFloat(bookingData.amount);
    }
    if (bookingData.refundAmount) {
      bookingData.refundAmount = parseFloat(bookingData.refundAmount);
    }

    // Create new forex booking
    const forexBooking = new ForexBooking(bookingData);
    const savedBooking = await forexBooking.save();

    res.status(201).json({
      success: true,
      message: 'Forex booking created successfully',
      data: savedBooking
    });

  } catch (error) {
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Booking ID already exists'
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: validationErrors
      });
    }

    console.error('Error creating forex booking:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};

// Get all forex bookings
const getAllForexBookings = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, paymentStatus } = req.query;
    
    // Build query
    let query = {};
    
    if (search) {
      query.$or = [
        { ticketId: { $regex: search, $options: 'i' } },
        { travelerName: { $regex: search, $options: 'i' } },
        { agentName: { $regex: search, $options: 'i' } },
        { bookingAgent: { $regex: search, $options: 'i' } }, // Added new field to search
        { contactNumber: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (paymentStatus) {
      query.paymentStatus = paymentStatus;
    }

    const bookings = await ForexBooking.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await ForexBooking.countDocuments(query);

    res.status(200).json({
      success: true,
      data: bookings,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    console.error('Error fetching forex bookings:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get forex booking by ID
const getForexBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Try to find by MongoDB _id first, then by ticketId
    let booking = await ForexBooking.findById(id);
    if (!booking) {
      booking = await ForexBooking.findOne({ ticketId: id });
    }

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Forex booking not found'
      });
    }

    res.status(200).json({
      success: true,
      data: booking
    });

  } catch (error) {
    console.error('Error fetching forex booking:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Update forex booking
const updateForexBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    // No file upload handling needed anymore

    // Parse documents if it's a string (from FormData)
    if (typeof updateData.documents === 'string') {
      try {
        updateData.documents = JSON.parse(updateData.documents);
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: 'Invalid documents format'
        });
      }
    }

    // Convert string numbers to actual numbers
    if (updateData.amount) {
      updateData.amount = parseFloat(updateData.amount);
    }
    if (updateData.refundAmount) {
      updateData.refundAmount = parseFloat(updateData.refundAmount);
    }

    // Find and update booking
    let booking = await ForexBooking.findById(id);
    if (!booking) {
      booking = await ForexBooking.findOne({ ticketId: id });
    }

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Forex booking not found'
      });
    }

    // Update booking
    const updatedBooking = await ForexBooking.findByIdAndUpdate(
      booking._id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Forex booking updated successfully',
      data: updatedBooking
    });

  } catch (error) {
    console.error('Error updating forex booking:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Delete forex booking
const deleteForexBooking = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find booking
    let booking = await ForexBooking.findById(id);
    if (!booking) {
      booking = await ForexBooking.findOne({ ticketId: id });
    }

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Forex booking not found'
      });
    }

    // Delete booking (no file cleanup needed)
    await ForexBooking.findByIdAndDelete(booking._id);

    res.status(200).json({
      success: true,
      message: 'Forex booking deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting forex booking:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = {
  createForexBooking,
  getAllForexBookings,
  getForexBookingById,
  updateForexBooking,
  deleteForexBooking
};