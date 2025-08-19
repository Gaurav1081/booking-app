const mongoose = require('mongoose');

const forexBookingSchema = new mongoose.Schema({
  ticketId: {
    type: String,
    required: true,
    unique: true
  },
  bookingType: {
    type: String,
    default: 'forex'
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
  documents: {
    type: {
      passport: {
        type: Boolean,
        default: false
      },
      visa: {
        type: Boolean,
        default: false
      },
      airlineTicket: {
        type: Boolean,
        default: false
      },
      panCard: {
        type: Boolean,
        default: false
      }
    },
    default: () => ({
      passport: false,
      visa: false,
      airlineTicket: false,
      panCard: false
    })
  },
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
  // Removed all file-related fields (ticketCopy, attachments)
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
forexBookingSchema.pre('save', function(next) {
  if (this.isModified() && !this.isNew) {
    this.lastModified = new Date();
  }
  next();
});

// Pre-save middleware to handle document parsing
forexBookingSchema.pre('save', function(next) {
  // Parse documents if it's a string (from form submission)
  if (typeof this.documents === 'string') {
    try {
      this.documents = JSON.parse(this.documents);
    } catch (e) {
      console.warn('Failed to parse documents field:', e);
      this.documents = {
        passport: false,
        visa: false,
        airlineTicket: false,
        panCard: false
      };
    }
  }
  
  // Ensure documents has all required fields
  if (this.documents && typeof this.documents === 'object') {
    this.documents = {
      passport: Boolean(this.documents.passport),
      visa: Boolean(this.documents.visa),
      airlineTicket: Boolean(this.documents.airlineTicket),
      panCard: Boolean(this.documents.panCard)
    };
  }
  
  next();
});

// Index for better query performance
forexBookingSchema.index({ ticketId: 1 });
forexBookingSchema.index({ agentName: 1 });
forexBookingSchema.index({ bookingAgent: 1 }); // New index for bookingAgent field
forexBookingSchema.index({ travelerName: 1 });
forexBookingSchema.index({ submittedAt: -1 });
forexBookingSchema.index({ dateOfBooking: -1 });

module.exports = mongoose.model('ForexBooking', forexBookingSchema);