const AirportTransfer = require('../models/AirportTransfer');

// Create new airport transfer booking
const createAirportTransfer = async (req, res) => {
  try {
    const transferData = { ...req.body };

    // Convert date strings to Date objects
    if (transferData.dateOfBooking) {
      transferData.dateOfBooking = new Date(transferData.dateOfBooking);
    }
    if (transferData.pickupTime) {
      transferData.pickupTime = new Date(transferData.pickupTime);
    }
    if (transferData.submittedAt) {
      transferData.submittedAt = new Date(transferData.submittedAt);
    }
    if (transferData.lastModified) {
      transferData.lastModified = new Date(transferData.lastModified);
    }

    // Convert numeric fields
    if (transferData.amount) {
      transferData.amount = parseFloat(transferData.amount);
    }
    if (transferData.refundAmount) {
      transferData.refundAmount = parseFloat(transferData.refundAmount);
    }

    // Create new airport transfer booking
    const newTransfer = new AirportTransfer(transferData);
    const savedTransfer = await newTransfer.save();

    res.status(201).json({
      success: true,
      message: 'Airport transfer booking created successfully',
      data: savedTransfer,
      ticketId: savedTransfer.ticketId
    });

  } catch (error) {
    console.error('Error creating airport transfer booking:', error);

    // Handle duplicate ticketId error
    if (error.code === 11000 && error.keyPattern && error.keyPattern.ticketId) {
      return res.status(400).json({
        success: false,
        message: 'Transfer ID already exists. Please try again.',
        error: 'Duplicate ticketId'
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to create airport transfer booking',
      error: error.message
    });
  }
};

// Get all airport transfer bookings
const getAllAirportTransfers = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = 'submittedAt', sortOrder = 'desc' } = req.query;
    
    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      sort: { [sortBy]: sortOrder === 'desc' ? -1 : 1 }
    };

    const transfers = await AirportTransfer.find()
      .sort(options.sort)
      .limit(options.limit * 1)
      .skip((options.page - 1) * options.limit)
      .exec();

    const total = await AirportTransfer.countDocuments();

    res.status(200).json({
      success: true,
      data: transfers,
      pagination: {
        currentPage: options.page,
        totalPages: Math.ceil(total / options.limit),
        totalRecords: total,
        hasNext: options.page < Math.ceil(total / options.limit),
        hasPrev: options.page > 1
      }
    });

  } catch (error) {
    console.error('Error fetching airport transfers:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch airport transfer bookings',
      error: error.message
    });
  }
};

// Get airport transfer by ID
const getAirportTransferById = async (req, res) => {
  try {
    const { id } = req.params;
    const transfer = await AirportTransfer.findById(id);

    if (!transfer) {
      return res.status(404).json({
        success: false,
        message: 'Airport transfer booking not found'
      });
    }

    res.status(200).json({
      success: true,
      data: transfer
    });

  } catch (error) {
    console.error('Error fetching airport transfer:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch airport transfer booking',
      error: error.message
    });
  }
};

// Get airport transfer by ticket ID
const getAirportTransferByTicketId = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const transfer = await AirportTransfer.findOne({ ticketId });

    if (!transfer) {
      return res.status(404).json({
        success: false,
        message: 'Airport transfer booking not found'
      });
    }

    res.status(200).json({
      success: true,
      data: transfer
    });

  } catch (error) {
    console.error('Error fetching airport transfer by ticket ID:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch airport transfer booking',
      error: error.message
    });
  }
};

// Update airport transfer booking
const updateAirportTransfer = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    // Get existing transfer to validate it exists
    const existingTransfer = await AirportTransfer.findById(id);
    if (!existingTransfer) {
      return res.status(404).json({
        success: false,
        message: 'Airport transfer booking not found'
      });
    }

    // Convert date strings to Date objects
    if (updateData.dateOfBooking) {
      updateData.dateOfBooking = new Date(updateData.dateOfBooking);
    }
    if (updateData.pickupTime) {
      updateData.pickupTime = new Date(updateData.pickupTime);
    }
    if (updateData.lastModified) {
      updateData.lastModified = new Date(updateData.lastModified);
    }

    // Convert numeric fields
    if (updateData.amount) {
      updateData.amount = parseFloat(updateData.amount);
    }
    if (updateData.refundAmount) {
      updateData.refundAmount = parseFloat(updateData.refundAmount);
    }

    const updatedTransfer = await AirportTransfer.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Airport transfer booking updated successfully',
      data: updatedTransfer
    });

  } catch (error) {
    console.error('Error updating airport transfer:', error);
    
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to update airport transfer booking',
      error: error.message
    });
  }
};

// Delete airport transfer booking
const deleteAirportTransfer = async (req, res) => {
  try {
    const { id } = req.params;
    const transfer = await AirportTransfer.findById(id);

    if (!transfer) {
      return res.status(404).json({
        success: false,
        message: 'Airport transfer booking not found'
      });
    }

    await AirportTransfer.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Airport transfer booking deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting airport transfer:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete airport transfer booking',
      error: error.message
    });
  }
};

module.exports = {
  createAirportTransfer,
  getAllAirportTransfers,
  getAirportTransferById,
  getAirportTransferByTicketId,
  updateAirportTransfer,
  deleteAirportTransfer
};