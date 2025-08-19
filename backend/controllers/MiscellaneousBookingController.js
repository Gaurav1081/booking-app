const MiscellaneousBooking = require('../models/MiscellaneousBooking');

const MiscellaneousBookingController = {
  // Create new miscellaneous booking
  create: async (req, res) => {
    try {
      console.log('Received booking data:', req.body);

      // Parse serviceDetails if it's a string (from FormData)
      let serviceDetails = req.body.serviceDetails;
      if (typeof serviceDetails === 'string') {
        try {
          serviceDetails = JSON.parse(serviceDetails);
        } catch (parseError) {
          console.error('Error parsing serviceDetails:', parseError);
          return res.status(400).json({
            success: false,
            message: 'Invalid service details format'
          });
        }
      }

      // Validate required fields
      const requiredFields = ['bookingDate', 'agentName', 'bookingAgent', 'bookingEntity', 'travelerName', 'contactNumber', 'serviceType', 'ticketId'];
      const missingFields = requiredFields.filter(field => !req.body[field]);
      
      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          message: `Missing required fields: ${missingFields.join(', ')}`
        });
      }

      // Validate service details
      if (!serviceDetails || !Array.isArray(serviceDetails) || serviceDetails.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'At least one service detail is required'
        });
      }

      // Check if all service details have descriptions
      const invalidDetails = serviceDetails.filter(detail => !detail.description || !detail.description.trim());
      if (invalidDetails.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'All service details must have a description'
        });
      }

      // Create booking data object
      const bookingData = {
        bookingDate: new Date(req.body.bookingDate),
        agentName: req.body.agentName.trim(),
        bookingAgent: req.body.bookingAgent.trim(),
        bookingEntity: req.body.bookingEntity.trim(),
        travelerName: req.body.travelerName.trim(),
        contactNumber: req.body.contactNumber.trim(),
        serviceType: req.body.serviceType,
        serviceDetails: serviceDetails,
        ticketId: req.body.ticketId.trim(),
        bookingType: req.body.bookingType || 'miscellaneous',
        
        // Payment information (optional)
        invoiceNumber: req.body.invoiceNumber ? req.body.invoiceNumber.trim() : '',
        creditNoteNumber: req.body.creditNoteNumber ? req.body.creditNoteNumber.trim() : '',
        amount: req.body.amount ? parseFloat(req.body.amount) : 0,
        refundAmount: req.body.refundAmount ? parseFloat(req.body.refundAmount) : 0,
        paymentStatus: req.body.paymentStatus || 'notReceived',
        
        // Timestamps
        submittedAt: req.body.submittedAt ? new Date(req.body.submittedAt) : new Date(),
        lastModified: req.body.lastModified ? new Date(req.body.lastModified) : undefined
      };

      // Create new booking
      const newBooking = new MiscellaneousBooking(bookingData);
      const savedBooking = await newBooking.save();

      console.log('Booking saved successfully:', savedBooking._id);

      res.status(201).json({
        success: true,
        message: 'Miscellaneous booking created successfully',
        data: savedBooking,
        ticketId: savedBooking.ticketId
      });

    } catch (error) {
      console.error('Error creating miscellaneous booking:', error);

      // Handle duplicate key error (ticketId already exists)
      if (error.code === 11000) {
        return res.status(400).json({
          success: false,
          message: 'Ticket ID already exists. Please generate a new one.',
          error: 'DUPLICATE_TICKET_ID'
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

      // Handle other errors
      res.status(500).json({
        success: false,
        message: 'Internal server error while creating booking',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
      });
    }
  },

  // Get all miscellaneous bookings
  getAll: async (req, res) => {
    try {
      const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
      
      const options = {
        page: parseInt(page),
        limit: parseInt(limit),
        sort: { [sortBy]: sortOrder === 'desc' ? -1 : 1 }
      };

      const bookings = await MiscellaneousBooking.find()
        .sort(options.sort)
        .limit(options.limit * 1)
        .skip((options.page - 1) * options.limit)
        .exec();

      const total = await MiscellaneousBooking.countDocuments();

      res.status(200).json({
        success: true,
        data: bookings,
        pagination: {
          currentPage: options.page,
          totalPages: Math.ceil(total / options.limit),
          totalBookings: total,
          hasNextPage: options.page < Math.ceil(total / options.limit),
          hasPrevPage: options.page > 1
        }
      });

    } catch (error) {
      console.error('Error fetching miscellaneous bookings:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching bookings',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
      });
    }
  },

  // Get booking by ID
  getById: async (req, res) => {
    try {
      const booking = await MiscellaneousBooking.findById(req.params.id);
      
      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Booking not found'
        });
      }

      res.status(200).json({
        success: true,
        data: booking
      });

    } catch (error) {
      console.error('Error fetching booking:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching booking',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
      });
    }
  },

  // Get booking by ticket ID
  getByTicketId: async (req, res) => {
    try {
      const booking = await MiscellaneousBooking.findOne({ ticketId: req.params.ticketId });
      
      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Booking not found with this ticket ID'
        });
      }

      res.status(200).json({
        success: true,
        data: booking
      });

    } catch (error) {
      console.error('Error fetching booking by ticket ID:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching booking',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
      });
    }
  },

  // Update booking
  update: async (req, res) => {
    try {
      const bookingId = req.params.id;
      
      // Parse serviceDetails if it's a string
      let serviceDetails = req.body.serviceDetails;
      if (typeof serviceDetails === 'string') {
        try {
          serviceDetails = JSON.parse(serviceDetails);
        } catch (parseError) {
          return res.status(400).json({
            success: false,
            message: 'Invalid service details format'
          });
        }
      }

      const updateData = {
        ...req.body,
        serviceDetails: serviceDetails,
        lastModified: new Date()
      };

      const updatedBooking = await MiscellaneousBooking.findByIdAndUpdate(
        bookingId,
        updateData,
        { new: true, runValidators: true }
      );

      if (!updatedBooking) {
        return res.status(404).json({
          success: false,
          message: 'Booking not found'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Booking updated successfully',
        data: updatedBooking
      });

    } catch (error) {
      console.error('Error updating booking:', error);
      res.status(500).json({
        success: false,
        message: 'Error updating booking',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
      });
    }
  },

  // Delete booking
  delete: async (req, res) => {
    try {
      const booking = await MiscellaneousBooking.findById(req.params.id);
      
      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Booking not found'
        });
      }

      await MiscellaneousBooking.findByIdAndDelete(req.params.id);

      res.status(200).json({
        success: true,
        message: 'Booking deleted successfully'
      });

    } catch (error) {
      console.error('Error deleting booking:', error);
      res.status(500).json({
        success: false,
        message: 'Error deleting booking',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
      });
    }
  }
};

module.exports = MiscellaneousBookingController;