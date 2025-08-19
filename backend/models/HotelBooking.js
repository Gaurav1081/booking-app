const mongoose = require('mongoose');

const hotelBookingSchema = new mongoose.Schema({
  // Booking Details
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
  checkInDate: {
    type: Date,
    required: true
  },
  checkOutDate: {
    type: Date,
    required: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  hotelName: {
    type: String,
    required: true,
    trim: true
  },
  
  // Booking ID
  ticketId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  bookingId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  bookingType: {
    type: String,
    default: 'hotel',
    enum: ['hotel']
  },
  
  // Payment Information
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
  timestamps: true // This adds createdAt and updatedAt automatically
});

// Pre-save middleware to update lastModified
hotelBookingSchema.pre('save', function(next) {
  if (this.isModified() && !this.isNew) {
    this.lastModified = new Date();
  }
  next();
});

// Index for better query performance
hotelBookingSchema.index({ ticketId: 1 });
hotelBookingSchema.index({ bookingId: 1 });
hotelBookingSchema.index({ agentName: 1 });
hotelBookingSchema.index({ bookingAgent: 1 });
hotelBookingSchema.index({ dateOfBooking: -1 });

const HotelBooking = mongoose.model('HotelBooking', hotelBookingSchema);

module.exports = HotelBooking;