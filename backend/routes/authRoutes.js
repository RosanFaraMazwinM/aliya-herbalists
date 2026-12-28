
const express = require('express');
const { body, validationResult } = require('express-validator');
const rateLimit = require('express-rate-limit');

const {
  signup,
  login,
  logout,
} = require('../controllers/authController');

const protect = require('../middleware/authMiddleware');

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many attempts. Please try again later.',
  },
});

const validateInput = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((error) => error.msg),
    });
  }

  next();
};

const usernameRules = body('username')
  .trim()
  .toLowerCase()
  .matches(/^[a-z0-9_]{3,20}$/)
  .withMessage('Username must be 3–20 characters using letters, numbers or underscores');

const passwordRules = body('password')
  .isString()
  .isLength({ min: 8, max: 72 })
  .withMessage('Password must contain between 8 and 72 characters');

router.post(
  '/signup',
  authLimiter,
  usernameRules,
  passwordRules,
  validateInput,
  signup
);

router.post(
  '/login',
  authLimiter,
  usernameRules,
  passwordRules,
  validateInput,
  login
);

router.post('/logout', logout);

// Check the currently authenticated user
router.get('/me', protect, (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      username: req.user.username,
    },
  });
});

module.exports = router;
