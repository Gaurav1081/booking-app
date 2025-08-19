const VisaBooking = require('../models/VisaBooking');

const visaBookingController = {
  // Create a new visa booking
  create: async (req, res) => {
    try {
      const bookingData = { ...req.body };

      // Convert date string to Date object
      if (bookingData.dateOfBooking) {
        bookingData.dateOfBooking = new Date(bookingData.dateOfBooking);
      }

      // Convert string numbers to actual numbers
      if (bookingData.amount) {
        bookingData.amount = parseFloat(bookingData.amount);
      }
      if (bookingData.refundAmount) {
        bookingData.refundAmount = parseFloat(bookingData.refundAmount);
      }

      const visaBooking = new VisaBooking(bookingData);
      const savedBooking = await visaBooking.save();

      res.status(201).json({
        success: true,
        message: 'Visa booking created successfully',
        data: savedBooking
      });
    } catch (error) {
      console.error('Error creating visa booking:', error);
      res.status(500).json({
        success: false,
        message: 'Error creating visa booking',
        error: error.message
      });
    }
  },

  // Get all visa bookings
  getAll: async (req, res) => {
    try {
      const bookings = await VisaBooking.find().sort({ createdAt: -1 });
      res.status(200).json({
        success: true,
        data: bookings
      });
    } catch (error) {
      console.error('Error fetching visa bookings:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching visa bookings',
        error: error.message
      });
    }
  },

  // Get visa booking by ID
  getById: async (req, res) => {
    try {
      const booking = await VisaBooking.findById(req.params.id);
      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Visa booking not found'
        });
      }
      res.status(200).json({
        success: true,
        data: booking
      });
    } catch (error) {
      console.error('Error fetching visa booking:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching visa booking',
        error: error.message
      });
    }
  },

  // Get visa booking by ticket ID
  getByTicketId: async (req, res) => {
    try {
      const booking = await VisaBooking.findOne({ ticketId: req.params.ticketId });
      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Visa booking not found'
        });
      }
      res.status(200).json({
        success: true,
        data: booking
      });
    } catch (error) {
      console.error('Error fetching visa booking by ticket ID:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching visa booking',
        error: error.message
      });
    }
  },

  // Update visa booking
  update: async (req, res) => {
    try {
      const bookingData = { ...req.body };

      // Convert date string to Date object
      if (bookingData.dateOfBooking) {
        bookingData.dateOfBooking = new Date(bookingData.dateOfBooking);
      }

      // Convert string numbers to actual numbers
      if (bookingData.amount) {
        bookingData.amount = parseFloat(bookingData.amount);
      }
      if (bookingData.refundAmount) {
        bookingData.refundAmount = parseFloat(bookingData.refundAmount);
      }

      const updatedBooking = await VisaBooking.findByIdAndUpdate(
        req.params.id,
        bookingData,
        { new: true, runValidators: true }
      );

      if (!updatedBooking) {
        return res.status(404).json({
          success: false,
          message: 'Visa booking not found'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Visa booking updated successfully',
        data: updatedBooking
      });
    } catch (error) {
      console.error('Error updating visa booking:', error);
      res.status(500).json({
        success: false,
        message: 'Error updating visa booking',
        error: error.message
      });
    }
  },

  // Delete visa booking
  delete: async (req, res) => {
    try {
      const deletedBooking = await VisaBooking.findByIdAndDelete(req.params.id);
      if (!deletedBooking) {
        return res.status(404).json({
          success: false,
          message: 'Visa booking not found'
        });
      }
      res.status(200).json({
        success: true,
        message: 'Visa booking deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting visa booking:', error);
      res.status(500).json({
        success: false,
        message: 'Error deleting visa booking',
        error: error.message
      });
    }
  }
};

module.exports = visaBookingController;