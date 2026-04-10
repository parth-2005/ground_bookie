const express = require('express');
const router = express.Router();
const { createGround, getGroundsById, createBooking, getBookingsByUser, getBookingsByGround, adminOnly } = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/authMiddleware');

/**
 * @route   GET /api/grounds
 * @desc    Get all grounds (can cache this)
 * @access  Public
 */
router.get('/', getGroundsById);

/**
 * @route   POST /api/grounds
 * @desc    Create a new ground (Admin only)
 * @access  Private (Admin)
 */
router.post('/', protect, admin, createGround);

/**
 * @route   POST /api/bookings
 * @desc    Book a ground (General user flow)
 * @access  Private (User)
 */
router.post('/', protect, createBooking);

/**
 * @route   GET /api/users/bookings/:userId
 * @desc    Get all bookings for a user (General user flow)
 * @access  Private (User)
 * @uses-middleware protect
 */
router.get('/mybookings/:userId', protect, getBookingsByUser);

/**
 * @route   GET /api/bookings/ground/:groundId
 * @desc    Get all bookings for a specific ground slot (Public/Admin)
 * @access  Public
 */
router.get('/ground/:groundId', getBookingsByGround);

/**
 * @route   PUT /api/admin/bookings/:bookingId/status
 * @desc    Admin update (Accept/Reject/Cancel) booking status
 * @access  Private (Admin)
 */
router.put('/admin/bookings/:bookingId/status', protect, admin, adminOnly, updateBookingStatus);

module.exports = router;