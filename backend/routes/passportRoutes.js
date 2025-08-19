// routes/passportRoutes.js
const express = require('express');
const router = express.Router();
const {
  createPassportDetails,
  searchPassportDetails,
  getPassportDetailsById,
  getAllPassportDetails,
  updatePassportDetails,
  deletePassportDetails
} = require('../controllers/passportController');

// Middleware for authentication (uncomment if you have auth middleware)
// const { protect } = require('../middleware/authMiddleware');

// Apply authentication to all routes (uncomment if needed)
// router.use(protect);

// Routes
router.post('/', createPassportDetails);
router.get('/search', searchPassportDetails);
router.get('/all', getAllPassportDetails);
router.get('/:id', getPassportDetailsById);
router.put('/:id', updatePassportDetails);
router.delete('/:id', deletePassportDetails);

module.exports = router;

// Don't forget to add this to your main app.js or server.js:
/*
const passportRoutes = require('./routes/passportRoutes');
app.use('/api/passport', passportRoutes);
*/