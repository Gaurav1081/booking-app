const mongoose = require('mongoose');

const airportTransferSchema = new mongoose.Schema({
  ticketId: {
    type: String,
    required: true,
    unique: true
  },
  bookingType: {
    type: String,
    default: 'airport_transfer',
    required: true
  },
  dateOfBooking: {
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
  city: {
    type: String,
    required: true,
    trim: true
  },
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
  submittedAt: {
    type: Date,
    default: Date.now
  },
  lastModified: {
    type: Date
  }
}, {
  timestamps: true
});

// Index for faster queries
airportTransferSchema.index({ ticketId: 1 });
airportTransferSchema.index({ agentName: 1 });
airportTransferSchema.index({ bookingAgent: 1 });
airportTransferSchema.index({ dateOfBooking: 1 });
airportTransferSchema.index({ city: 1 });

// Pre-save middleware to update lastModified
airportTransferSchema.pre('save', function(next) {
  // Update lastModified on save
  if (this.isModified() && !this.isNew) {
    this.lastModified = new Date();
  }
  
  next();
});

// Clean up JSON output
airportTransferSchema.set('toJSON', { 
  transform: function(doc, ret) {
    // Remove internal fields from JSON output
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('AirportTransfer', airportTransferSchema);