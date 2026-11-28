const express = require('express');
const router = express.Router();
const {
  submitFeedback,
  getAllFeedback,
  getFeedbackStats,
} = require('../controllers/feedbackController');
const { protect, admin, optionalAuth } = require('../middleware/authMiddleware');

// Public submission (attaches logged-in user if token exists)
router.post('/', optionalAuth, submitFeedback);

// Public stats summary
router.get('/stats', getFeedbackStats);

// Admin-protected feedback management
router.get('/', protect, admin, getAllFeedback);

module.exports = router;
