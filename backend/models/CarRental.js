const mongoose = require('mongoose');

const carRentalSchema = new mongoose.Schema({
  // Basic booking information
  bookingId: {
    type: String,
    required: true,
    unique: true
  },
  ticketId: {
    type: String,
    required: true
  },
  bookingType: {
    type: String,
    default: 'car_rental'
  },
  
  // Rental details
  dateOfBooking: {
    type: Date,
    required: true
  },
  agentName: {
    type: String,
    required: true,
    trim: true
  },
  bookingEntity: {
    type: String,
    required: true,
    trim: true
  },
  // NEW FIELD: Booking Agent
  bookingAgent: {
    type: String,
    required: true,
    trim: true
  },
  travelerName: {
    type: String,
    required: true,
    trim: true
  },
  contactNumber: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  
  // Location and timing details
  pickupLocation: {
    type: String,
    required: true,
    trim: true
  },
  dropoffLocation: {
    type: String,
    required: true,
    trim: true
  },
  pickupTime: {
    type: Date,
    required: true
  },
  dropoffTime: {
    type: Date,
    required: false  // CHANGED: Made optional since frontend doesn't collect this
  },
  
  // Payment information
  invoiceNumber: {
    type: String,
    trim: true
  },
  creditNoteNumber: {
    type: String,
    trim: true
  },
  amount: {
    type: Number,
    min: 0
  },
  refundAmount: {
    type: Number,
    min: 0,
    default: 0
  },
  paymentStatus: {
    type: String,
    enum: ['received', 'notReceived'],
    default: 'notReceived'
  },
  
  // Timestamps
  submittedAt: {
    type: Date,
    default: Date.now
  },
  lastModified: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster queries
carRentalSchema.index({ bookingId: 1 });
carRentalSchema.index({ ticketId: 1 });
carRentalSchema.index({ travelerName: 1 });
carRentalSchema.index({ agentName: 1 });
carRentalSchema.index({ bookingAgent: 1 }); // Index for new field

// Pre-save middleware to update lastModified
carRentalSchema.pre('save', function(next) {
  if (this.isModified() && !this.isNew) {
    this.lastModified = new Date();
  }
  next();
});

module.exports = mongoose.model('CarRental', carRentalSchema);