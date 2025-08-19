// controllers/passportController.js
const PassportDetails = require('../models/PassportDetails');

// Create new passport details
const createPassportDetails = async (req, res) => {
  try {
    const {
      passportNumber,
      fullName,
      dateOfBirth,
      placeOfBirth,
      nationality,
      dateOfIssue,
      dateOfExpiry,
      placeOfIssue,
      gender,
      travelInsuranceInfo
    } = req.body;

    // Check if passport number already exists
    const existingPassport = await PassportDetails.findOne({ passportNumber });
    if (existingPassport) {
      return res.status(400).json({
        success: false,
        message: 'Passport number already exists'
      });
    }

    const passportDetails = new PassportDetails({
      passportNumber,
      fullName,
      dateOfBirth,
      placeOfBirth,
      nationality,
      dateOfIssue,
      dateOfExpiry,
      placeOfIssue,
      gender,
      travelInsuranceInfo,
      createdBy: req.user?.id // If you have authentication
    });

    const savedPassport = await passportDetails.save();

    res.status(201).json({
      success: true,
      message: 'Passport details saved successfully',
      data: savedPassport
    });

  } catch (error) {
    console.error('Error creating passport details:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};

// Search passport details
const searchPassportDetails = async (req, res) => {
  try {
    const { query, page = 1, limit = 10 } = req.query;

    if (!query || query.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    const searchRegex = new RegExp(query.trim(), 'i');
    
    const searchCriteria = {
      $or: [
        { passportNumber: searchRegex },
        { fullName: searchRegex },
        { nationality: searchRegex },
        { placeOfBirth: searchRegex },
        { placeOfIssue: searchRegex }
      ]
    };

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [passports, totalCount] = await Promise.all([
      PassportDetails.find(searchCriteria)
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 }),
      PassportDetails.countDocuments(searchCriteria)
    ]);

    res.status(200).json({
      success: true,
      data: passports,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(totalCount / parseInt(limit)),
        count: totalCount
      }
    });

  } catch (error) {
    console.error('Error searching passport details:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get passport details by ID
const getPassportDetailsById = async (req, res) => {
  try {
    const { id } = req.params;

    const passport = await PassportDetails.findById(id);
    
    if (!passport) {
      return res.status(404).json({
        success: false,
        message: 'Passport details not found'
      });
    }

    res.status(200).json({
      success: true,
      data: passport
    });

  } catch (error) {
    console.error('Error fetching passport details:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get all passport details (with pagination)
const getAllPassportDetails = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [passports, totalCount] = await Promise.all([
      PassportDetails.find()
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 }),
      PassportDetails.countDocuments()
    ]);

    res.status(200).json({
      success: true,
      data: passports,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(totalCount / parseInt(limit)),
        count: totalCount
      }
    });

  } catch (error) {
    console.error('Error fetching passport details:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Update passport details
const updatePassportDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const passport = await PassportDetails.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!passport) {
      return res.status(404).json({
        success: false,
        message: 'Passport details not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Passport details updated successfully',
      data: passport
    });

  } catch (error) {
    console.error('Error updating passport details:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};

// Delete passport details
const deletePassportDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const passport = await PassportDetails.findByIdAndDelete(id);

    if (!passport) {
      return res.status(404).json({
        success: false,
        message: 'Passport details not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Passport details deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting passport details:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = {
  createPassportDetails,
  searchPassportDetails,
  getPassportDetailsById,
  getAllPassportDetails,
  updatePassportDetails,
  deletePassportDetails
};