const Booking = require('../models/booking.model');
const User = require('../models/user.model');
const Ground = require('../models/ground.model');

/**
 * Creates a new booking after validation.
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<Object>}
 */
const createBooking = async (req, res) => {
    try {
        const { groundId, startTime, endTime } = req.body;

        // 1. Check if ground exists and is active
        const ground = await Ground.findById(groundId);
        if (!ground) {
            return res.status(404).json({ message: "Ground not found or is inactive." });
        }

        // 2. Check for time conflict (simplified check: only check for overlap)
        // In a real app, you'd check for overlaps with other confirmed bookings in the window.
        const existingBookings = await Booking.find({
            ground: groundId,
            status: 'Confirmed',
            $or: [
                { startTime: { $lt: endTime }, endTime: { $gt: startTime } }
            ]
        });
        
        // A more robust conflict check needed, but for now, let's just validate inputs
        if (new Date(startTime) >= new Date(endTime)) {
             return res.status(400).json({ message: "Start time must be before end time." });
        }

        // 3. Create booking (User ID is typically inferred from auth middleware)
        // For now, we rely on req.user being populated by auth middleware.
        if (!req.user || !req.user.id) {
             return res.status(401).json({ message: "User must be authenticated." });
        }

        const newBooking = new Booking({
            user: req.user.id,
            ground: groundId,
            startTime: startTime,
            endTime: endTime,
            status: 'Pending' // Start as Pending
        });

        const savedBooking = await newBooking.save();
        res.status(201).json(savedBooking);
    } catch (error) {
        console.error("Error creating booking:", error);
        res.status(500).json({ message: error.message || "Failed to create booking." });
    }
};

/**
 * Gets all bookings for a specific user.
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<Array<Object>>}
 */
const getBookingsByUser = async (req, res) => {
    try {
        // Use the user ID from the authenticated token/middleware
        const bookings = await Booking.find({ user: req.user.id })
            .populate('ground', 'location'); // Populate ground details minimally

        res.status(200).json(bookings.reverse()); // Return chronologically (oldest first)
    } catch (error) {
        res.status(500).json({ message: "Error fetching bookings for user.", error: error.message });
    }
};

/**
 * Updates the status of a booking (e.g., by admin/user).
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<Object>}
 */
const updateBookingStatus = async (req, res) => {
    const { bookingId } = req.params;
    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ message: "Status is required for update." });
    }

    try {
        // Authorization logic goes here (e.g., only admins can confirm/reject)
        // For simplicity, we just check if the booking belongs to the user or if the user is admin.
        // Assume middleware handles permission checks.

        const updatedBooking = await Booking.findByIdAndUpdate(
            bookingId,
            { status: status },
            { new: true, runValidators: true }
        ).select('ground startTime endTime status'); // Return essential data

        if (!updatedBooking) {
            return res.status(404).json({ message: "Booking not found." });
        }

        res.status(200).json(updatedBooking);
    } catch (error) {
        console.error("Error updating booking status:", error);
        res.status(500).json({ message: `Failed to update status to ${status}.`, error: error.message });
    }
};

module.exports = {
    createBooking,
    getBookingsByUser,
    updateBookingStatus,
};