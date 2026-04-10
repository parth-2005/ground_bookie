const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const asyncHandler = require('express-async-handler');

/**
 * @desc    Auth middleware to protect routes
 * @hasError
 * @res     User object payload
*/
const protect = asyncHandler(async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Attach user data to request object (excluding password)
            req.user = await User.findById(decoded.id).select('-password');
            if (!req.user) {
                res.status(401).json({ message: "Not authorized, user not found" });
                return;
            }
            next();

        } catch (error) {
            console.error(error);
            res.status(401).json({ message: "Not authorized, token failed or invalid" });
        }
    }

    if (!token) {
        res.status(401).json({ message: "Not authorized, no token" });
    }
});

/**
 * @desc    Role-based middleware to check if the user is Admin
 * @hasError
 * @res     User object payload
*/
const admin = asyncHandler(async (req, res, next) => {
    // The 'protect' middleware must run before 'admin'
    if (req.user && req.user.role === 'Admin') {
        next();
    } else {
        res.status(403).json({ message: "Not authorized, insufficient permissions: Admin role required." });
    }
});

module.exports = { protect, admin };