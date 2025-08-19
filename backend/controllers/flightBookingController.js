const FlightBooking = require('../models/flightbooking');

// Create a new flight booking
const createFlightBooking = async (req, res) => {
  try {
    const bookingData = req.body;
    
    // Parse journeyDetails if it's a JSON string
    if (typeof bookingData.journeyDetails === 'string') {
      try {
        bookingData.journeyDetails = JSON.parse(bookingData.journeyDetails);
      } catch (parseError) {
        console.error('Error parsing journeyDetails:', parseError);
        return res.status(400).json({
          success: false,
          message: 'Invalid journeyDetails format. Must be valid JSON.'
        });
      }
    }
    
    // Validate required fields
    const requiredFields = ['ticketId', 'agentName', 'bookingAgent', 'bookingEntity', 'travelerName', 'contactNumber', 'journeyDetails'];
    const missingFields = requiredFields.filter(field => !bookingData[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`
      });
    }

    // Check if ticket ID already exists
    const existingBooking = await FlightBooking.findOne({ ticketId: bookingData.ticketId });
    if (existingBooking) {
      return res.status(409).json({
        success: false,
        message: 'A booking with this ticket ID already exists'
      });
    }
    
    // Create new booking document
    const newBooking = new FlightBooking(bookingData);
    
    // Save to database
    const savedBooking = await newBooking.save();
    
    res.status(201).json({
      success: true,
      message: 'Flight booking created successfully',
      data: savedBooking
    });
  } catch (error) {
    console.error('Error creating flight booking:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'A booking with this ticket ID already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to create flight booking',
      error: error.message
    });
  }
};

// Get all flight bookings with pagination
const getAllFlightBookings = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    // Build filter object
    const filter = {};
    if (req.query.paymentStatus) {
      filter.paymentStatus = req.query.paymentStatus;
    }
    if (req.query.agentName) {
      filter.agentName = new RegExp(req.query.agentName, 'i');
    }
    if (req.query.bookingAgent) {
      filter.bookingAgent = new RegExp(req.query.bookingAgent, 'i');
    }
    
    const bookings = await FlightBooking.find(filter)
      .sort({ submittedAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await FlightBooking.countDocuments(filter);
    
    res.status(200).json({
      success: true,
      data: bookings,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalRecords: total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Error fetching flight bookings:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch flight bookings',
      error: error.message
    });
  }
};

// Get a single flight booking by ID
const getFlightBookingById = async (req, res) => {
  try {
    const booking = await FlightBooking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Flight booking not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Error fetching flight booking:', error);
    
    // Handle invalid ObjectId
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID format'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to fetch flight booking',
      error: error.message
    });
  }
};

// Search flight booking by ticket ID
const searchFlightBookingByTicketId = async (req, res) => {
  try {
    const { ticketId } = req.params;
    
    if (!ticketId) {
      return res.status(400).json({
        success: false,
        message: 'Ticket ID is required'
      });
    }
    
    const booking = await FlightBooking.findOne({ ticketId: ticketId });
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Flight booking not found with this ticket ID'
      });
    }
    
    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Error searching flight booking:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to search flight booking',
      error: error.message
    });
  }
};

// Update a flight booking
const updateFlightBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Parse journeyDetails if it's a JSON string during update
    if (typeof updateData.journeyDetails === 'string') {
      try {
        updateData.journeyDetails = JSON.parse(updateData.journeyDetails);
      } catch (parseError) {
        console.error('Error parsing journeyDetails:', parseError);
        return res.status(400).json({
          success: false,
          message: 'Invalid journeyDetails format. Must be valid JSON.'
        });
      }
    }
    
    // Add lastModified timestamp
    updateData.lastModified = new Date().toISOString();
    
    const updatedBooking = await FlightBooking.findByIdAndUpdate(
      id,
      updateData,
      { 
        new: true, 
        runValidators: true,
        context: 'query' 
      }
    );
    
    if (!updatedBooking) {
      return res.status(404).json({
        success: false,
        message: 'Flight booking not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Flight booking updated successfully',
      data: updatedBooking
    });
  } catch (error) {
    console.error('Error updating flight booking:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }
    
    // Handle invalid ObjectId
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID format'
      });
    }
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'A booking with this ticket ID already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to update flight booking',
      error: error.message
    });
  }
};

// Delete a flight booking
const deleteFlightBooking = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedBooking = await FlightBooking.findByIdAndDelete(id);
    
    if (!deletedBooking) {
      return res.status(404).json({
        success: false,
        message: 'Flight booking not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Flight booking deleted successfully',
      data: deletedBooking
    });
  } catch (error) {
    console.error('Error deleting flight booking:', error);
    
    // Handle invalid ObjectId
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID format'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to delete flight booking',
      error: error.message
    });
  }
};

// Get booking statistics
const getBookingStats = async (req, res) => {
  try {
    const totalBookings = await FlightBooking.countDocuments();
    const paidBookings = await FlightBooking.countDocuments({ paymentStatus: 'received' });
    const unpaidBookings = await FlightBooking.countDocuments({ paymentStatus: 'notReceived' });
    
    // Get recent bookings (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentBookings = await FlightBooking.countDocuments({
      submittedAt: { $gte: thirtyDaysAgo }
    });
    
    res.status(200).json({
      success: true,
      data: {
        totalBookings,
        paidBookings,
        unpaidBookings,
        recentBookings,
        paymentRate: totalBookings > 0 ? ((paidBookings / totalBookings) * 100).toFixed(2) : 0
      }
    });
  } catch (error) {
    console.error('Error fetching booking stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch booking statistics',
      error: error.message
    });
  }
};

module.exports = {
  createFlightBooking,
  getAllFlightBookings,
  getFlightBookingById,
  searchFlightBookingByTicketId,
  updateFlightBooking,
  deleteFlightBooking,
  getBookingStats
};