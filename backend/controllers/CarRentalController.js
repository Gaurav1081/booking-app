const CarRental = require('../models/CarRental');

// Create a new car rental booking
const createCarRental = async (req, res) => {
  try {
    const {
      bookingId,
      ticketId,
      bookingType,
      dateOfBooking,
      agentName,
      bookingEntity,
      bookingAgent, // New field
      travelerName,
      contactNumber,
      city,
      pickupLocation,
      dropoffLocation,
      pickupTime,
      dropoffTime,
      invoiceNumber,
      creditNoteNumber,
      amount,
      refundAmount,
      paymentStatus,
      submittedAt,
      lastModified
    } = req.body;

    // Prepare car rental data
    const carRentalData = {
      bookingId,
      ticketId: ticketId || bookingId,
      bookingType: bookingType || 'car_rental',
      dateOfBooking,
      agentName,
      bookingEntity,
      bookingAgent, // New field
      travelerName,
      contactNumber,
      city,
      pickupLocation,
      dropoffLocation,
      pickupTime,
      dropoffTime,
      invoiceNumber,
      creditNoteNumber,
      amount: amount ? parseFloat(amount) : undefined,
      refundAmount: refundAmount ? parseFloat(refundAmount) : 0,
      paymentStatus: paymentStatus || 'notReceived',
      submittedAt: submittedAt || new Date(),
      lastModified: lastModified || new Date()
    };

    // Create new car rental booking
    const carRental = new CarRental(carRentalData);
    const savedCarRental = await carRental.save();

    res.status(201).json({
      success: true,
      message: 'Car rental booking created successfully',
      data: savedCarRental
    });

  } catch (error) {
    console.error('Error creating car rental booking:', error);

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: validationErrors
      });
    }

    // Handle duplicate booking ID error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Booking ID already exists'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get all car rental bookings
const getAllCarRentals = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = 'submittedAt', sortOrder = 'desc' } = req.query;
    
    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      sort: { [sortBy]: sortOrder === 'desc' ? -1 : 1 }
    };

    const carRentals = await CarRental.find()
      .sort(options.sort)
      .limit(options.limit * 1)
      .skip((options.page - 1) * options.limit)
      .exec();

    const totalCount = await CarRental.countDocuments();

    res.status(200).json({
      success: true,
      data: carRentals,
      pagination: {
        currentPage: options.page,
        totalPages: Math.ceil(totalCount / options.limit),
        totalItems: totalCount,
        itemsPerPage: options.limit
      }
    });

  } catch (error) {
    console.error('Error fetching car rental bookings:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get car rental booking by ID
const getCarRentalById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const carRental = await CarRental.findOne({
      $or: [
        { _id: id },
        { bookingId: id },
        { ticketId: id }
      ]
    });

    if (!carRental) {
      return res.status(404).json({
        success: false,
        message: 'Car rental booking not found'
      });
    }

    res.status(200).json({
      success: true,
      data: carRental
    });

  } catch (error) {
    console.error('Error fetching car rental booking:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Update car rental booking
const updateCarRental = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };
    
    // Handle numeric fields
    if (updateData.amount) updateData.amount = parseFloat(updateData.amount);
    if (updateData.refundAmount) updateData.refundAmount = parseFloat(updateData.refundAmount);
    
    // Set lastModified
    updateData.lastModified = new Date();

    const carRental = await CarRental.findOneAndUpdate(
      {
        $or: [
          { _id: id },
          { bookingId: id },
          { ticketId: id }
        ]
      },
      updateData,
      { new: true, runValidators: true }
    );

    if (!carRental) {
      return res.status(404).json({
        success: false,
        message: 'Car rental booking not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Car rental booking updated successfully',
      data: carRental
    });

  } catch (error) {
    console.error('Error updating car rental booking:', error);

    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: validationErrors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Delete car rental booking
const deleteCarRental = async (req, res) => {
  try {
    const { id } = req.params;
    
    const carRental = await CarRental.findOneAndDelete({
      $or: [
        { _id: id },
        { bookingId: id },
        { ticketId: id }
      ]
    });

    if (!carRental) {
      return res.status(404).json({
        success: false,
        message: 'Car rental booking not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Car rental booking deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting car rental booking:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

module.exports = {
  createCarRental,
  getAllCarRentals,
  getCarRentalById,
  updateCarRental,
  deleteCarRental
};