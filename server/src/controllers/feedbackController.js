const Feedback = require('../models/Feedback');
const Movie = require('../models/Movie');

// @desc Submit user feedback, movie request, or broken link report
// @route POST /api/feedback
// @access Public (Optional Auth attaches user if logged in)
const submitFeedback = async (req, res, next) => {
  try {
    const { name, email, category, title, message, rating } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required fields.',
      });
    }

    const feedback = await Feedback.create({
      name,
      email,
      category: category || 'general',
      title: title || '',
      message,
      rating: rating || 5,
      user: req.user ? req.user._id : null,
    });

    res.status(201).json({
      success: true,
      message: 'Feedback received successfully. Thank you for contributing to MoodFlix!',
      feedbackId: feedback._id,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Get all feedback submissions with optional category filter
// @route GET /api/feedback
// @access Private/Admin
const getAllFeedback = async (req, res, next) => {
  try {
    const { category, status } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (status) filter.status = status;

    const feedbackList = await Feedback.find(filter)
      .sort({ createdAt: -1 })
      .populate('user', 'name email role');

    res.status(200).json({
      success: true,
      count: feedbackList.length,
      feedback: feedbackList,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Get feedback analytics & catalog health metrics
// @route GET /api/feedback/stats
// @access Public
const getFeedbackStats = async (req, res, next) => {
  try {
    const [totalFeedback, movieRequests, brokenReports, totalMovies] = await Promise.all([
      Feedback.countDocuments(),
      Feedback.countDocuments({ category: 'movie-request' }),
      Feedback.countDocuments({ category: 'broken-link' }),
      Movie.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      analytics: {
        totalFeedback,
        movieRequests,
        brokenReports,
        catalogTotalMovies: totalMovies,
        uptimeService: 'MoodFlix Feedback Engine v2.0',
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitFeedback,
  getAllFeedback,
  getFeedbackStats,
};
