const mongoose = require('mongoose');

const journeyDetailSchema = new mongoose.Schema({
  from: {
    type: String,
    required: true,
    trim: true
  },
  to: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    required: true
  }
});

const flightBookingSchema = new mongoose.Schema({
  ticketId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  agentName: {
    type: String,
    required: true,
    trim: true
  },
  bookingAgent: {
    type: String,
    required: true,
    trim: true
  },
  bookingEntity: {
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
  passportNumber: {
    type: String,
    trim: true
  },
  journeyDetails: [journeyDetailSchema],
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
    min: 0
  },
  paymentStatus: {
    type: String,
    enum: ['received', 'notReceived'],
    default: 'notReceived'
  },
  bookingType: {
    type: String,
    default: 'flight'
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  lastModified: {
    type: Date
  }
}, {
  timestamps: true // This adds createdAt and updatedAt automatically
});

// Create indexes for better query performance
flightBookingSchema.index({ ticketId: 1 });
flightBookingSchema.index({ submittedAt: -1 });
flightBookingSchema.index({ agentName: 1 });
flightBookingSchema.index({ bookingAgent: 1 });

module.exports = mongoose.model('FlightBooking', flightBookingSchema);