// models/PassportDetails.js
const mongoose = require('mongoose');

const passportDetailsSchema = new mongoose.Schema({
  passportNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true
  },
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  placeOfBirth: {
    type: String,
    required: true,
    trim: true
  },
  nationality: {
    type: String,
    required: true,
    trim: true
  },
  dateOfIssue: {
    type: Date,
    required: true
  },
  dateOfExpiry: {
    type: Date,
    required: true
  },
  placeOfIssue: {
    type: String,
    required: true,
    trim: true
  },
  gender: {
    type: String,
    required: true,
    enum: ['M', 'F', 'Other']
  },
  travelInsuranceInfo: {
    type: String,
    trim: true,
    default: ''
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Assuming you have a User model
    required: false
  }
}, {
  timestamps: true
});

// Index for better search performance
passportDetailsSchema.index({
  passportNumber: 'text',
  fullName: 'text',
  nationality: 'text',
  placeOfBirth: 'text',
  placeOfIssue: 'text'
});

// Validate passport expiry date
passportDetailsSchema.pre('save', function(next) {
  if (this.dateOfExpiry <= this.dateOfIssue) {
    return next(new Error('Expiry date must be after issue date'));
  }
  if (this.dateOfIssue <= this.dateOfBirth) {
    return next(new Error('Issue date must be after date of birth'));
  }
  next();
});

module.exports = mongoose.model('PassportDetails', passportDetailsSchema);