const HotelBooking = require('../models/HotelBooking');

// Create a new hotel booking
const createHotelBooking = async (req, res) => {
  try {
    // Extract form data from request body
    const {
      dateOfBooking,
      agentName,
      bookingEntity,
      bookingAgent,
      travelerName,
      contactNumber,
      checkInDate,
      checkOutDate,
      city,
      hotelName,
      ticketId,
      bookingId,
      invoiceNumber,
      creditNoteNumber,
      amount,
      refundAmount,
      paymentStatus,
      submittedAt,
      lastModified
    } = req.body;

    // Create new hotel booking document
    const newHotelBooking = new HotelBooking({
      dateOfBooking,
      agentName,
      bookingEntity,
      bookingAgent,
      travelerName,
      contactNumber,
      checkInDate,
      checkOutDate,
      city,
      hotelName,
      ticketId,
      bookingId,
      bookingType: 'hotel',
      invoiceNumber,
      creditNoteNumber,
      amount: amount ? parseFloat(amount) : undefined,
      refundAmount: refundAmount ? parseFloat(refundAmount) : 0,
      paymentStatus: paymentStatus || 'notReceived',
      submittedAt: submittedAt || new Date(),
      lastModified: lastModified || new Date()
    });

    // Save to database
    const savedBooking = await newHotelBooking.save();

    res.status(201).json({
      success: true,
      message: 'Hotel booking created successfully',
      data: savedBooking
    });

  } catch (error) {
    console.error('Error creating hotel booking:', error);
    
    // Handle specific validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors
      });
    }
    
    // Handle duplicate key error (unique constraint violation)
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({
        success: false,
        message: `${field} already exists. Please use a different ${field}.`
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};

// Get all hotel bookings
const getAllHotelBookings = async (req, res) => {
  try {
    const bookings = await HotelBooking.find()
      .sort({ dateOfBooking: -1 }) // Sort by booking date, newest first
      .exec();

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });

  } catch (error) {
    console.error('Error fetching hotel bookings:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};

// Get hotel booking by ID
const getHotelBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const booking = await HotelBooking.findById(id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Hotel booking not found'
      });
    }

    res.status(200).json({
      success: true,
      data: booking
    });

  } catch (error) {
    console.error('Error fetching hotel booking:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};

// Get hotel booking by ticket ID
const getHotelBookingByTicketId = async (req, res) => {
  try {
    const { ticketId } = req.params;
    
    const booking = await HotelBooking.findOne({ 
      $or: [{ ticketId: ticketId }, { bookingId: ticketId }] 
    });
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Hotel booking not found with this ticket ID'
      });
    }

    res.status(200).json({
      success: true,
      data: booking
    });

  } catch (error) {
    console.error('Error fetching hotel booking by ticket ID:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};

// Update hotel booking
const updateHotelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };
    
    // Update lastModified timestamp
    updateData.lastModified = new Date();
    
    // Parse numeric fields
    if (updateData.amount) updateData.amount = parseFloat(updateData.amount);
    if (updateData.refundAmount) updateData.refundAmount = parseFloat(updateData.refundAmount);

    const updatedBooking = await HotelBooking.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedBooking) {
      return res.status(404).json({
        success: false,
        message: 'Hotel booking not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Hotel booking updated successfully',
      data: updatedBooking
    });

  } catch (error) {
    console.error('Error updating hotel booking:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};

// Delete hotel booking
const deleteHotelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedBooking = await HotelBooking.findByIdAndDelete(id);
    
    if (!deletedBooking) {
      return res.status(404).json({
        success: false,
        message: 'Hotel booking not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Hotel booking deleted successfully',
      data: deletedBooking
    });

  } catch (error) {
    console.error('Error deleting hotel booking:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};

module.exports = {
  createHotelBooking,
  getAllHotelBookings,
  getHotelBookingById,
  getHotelBookingByTicketId,
  updateHotelBooking,
  deleteHotelBooking
};