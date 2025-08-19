const mongoose = require('mongoose');

const serviceDetailSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true,
    trim: true
  },
  notes: {
    type: String,
    trim: true,
    default: ''
  }
});

const miscellaneousBookingSchema = new mongoose.Schema({
  // Basic booking information
  bookingDate: {
    type: Date,
    required: true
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
  
  // Service information
  serviceType: {
    type: String,
    required: true,
    enum: ['visa', 'insurance', 'forex', 'transportation', 'accommodation', 'tour-package', 'documentation', 'consultation', 'other']
  },
  serviceDetails: [serviceDetailSchema],
  
  // Generated ticket information
  ticketId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  bookingType: {
    type: String,
    default: 'miscellaneous'
  },
  
  // Payment information
  invoiceNumber: {
    type: String,
    trim: true,
    default: ''
  },
  creditNoteNumber: {
    type: String,
    trim: true,
    default: ''
  },
  amount: {
    type: Number,
    min: 0,
    default: 0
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

// Update lastModified on save
miscellaneousBookingSchema.pre('save', function(next) {
  if (this.isModified() && !this.isNew) {
    this.lastModified = new Date();
  }
  next();
});

// Index for better query performance
miscellaneousBookingSchema.index({ ticketId: 1 });
miscellaneousBookingSchema.index({ bookingDate: 1 });
miscellaneousBookingSchema.index({ agentName: 1 });
miscellaneousBookingSchema.index({ bookingAgent: 1 });
miscellaneousBookingSchema.index({ travelerName: 1 });

const MiscellaneousBooking = mongoose.model('MiscellaneousBooking', miscellaneousBookingSchema);

module.exports = MiscellaneousBooking;