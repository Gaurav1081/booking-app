const mongoose = require('mongoose');

const visaBookingSchema = new mongoose.Schema({
  ticketId: {
    type: String,
    required: true,
    unique: true
  },
  bookingType: {
    type: String,
    default: 'visa'
  },
  dateOfBooking: {
    type: Date,
    required: true
  },
  agentName: {
    type: String,
    required: true
  },
  bookingAgent: {
    type: String,
    required: true
  },
  bookingEntity: {
    type: String,
    required: true
  },
  travelerName: {
    type: String,
    required: true
  },
  contactNumber: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  // Document information as text fields (optional)
  passport: {
    type: String,
    default: ''
  },
  airlineTicket: {
    type: String,
    default: ''
  },
  hotelBookingConfirmation: {
    type: String,
    default: ''
  },
  panCard: {
    type: String,
    default: ''
  },
  // Payment Information
  invoiceNumber: {
    type: String,
    default: ''
  },
  creditNoteNumber: {
    type: String,
    default: ''
  },
  amount: {
    type: Number,
    default: 0
  },
  refundAmount: {
    type: Number,
    default: 0
  },
  paymentStatus: {
    type: String,
    enum: ['received', 'notReceived'],
    default: 'notReceived'
  },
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

// Update lastModified on save
visaBookingSchema.pre('save', function(next) {
  this.lastModified = new Date();
  next();
});

module.exports = mongoose.model('VisaBooking', visaBookingSchema);