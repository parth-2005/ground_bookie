const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const generateToken = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const asyncHandler = require('express-async-handler');

/**
 * @desc    Register a new user
 * @handler asyncHandler
 * @req      {email, googleId, name, password}
 * @res      User object
 */
const registerUser = asyncHandler(async (req, res) => {
    const { email, googleId, name, password } = req.body;

    const userExists = await User.findOne({ $or: [{ email: email }, { googleId: googleId }] });

    if (userExists) {
        res.status(400).json({ message: "User already exists" });
        return;
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
        email,
        googleId: googleId,
        name,
        password: hashedPassword,
        role: 'User' // New users register as 'User'
    });

    if (user) {
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        });
    } else {
        res.status(400).json({ message: "Invalid user payload" });
    }
});

/**
 * @desc    Authenticate user & get token
 * @handler asyncHandler
 * @req      {email, password}
 * @res      {user: { ... }, token: string}
*/
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && await bcrypt.compare(password, user.password)) {
        // Token generation payload includes ID and role for middleware access
        const token = generateToken(user._id, user.role, process.env.JWT_SECRET);

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: token
        });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
});

/**
 * @desc    Refresh the access token using a refreshToken
 * @handler asyncHandler
 * @req      {refreshToken}
 * @res      {token: string}
*/
const refreshAccessToken = asyncHandler(async (req, res) => {
    const { refreshToken } = req.body;

    // In a real-world app, we'd verify this token against a redis/database store.
    // For now, we assume the token is valid and just re-issue a JWT.
    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);

    if (!decoded) {
        res.status(403).json({ message: "Invalid or expired token" });
        return;
    }
    
    // Re-generate the token with current user info
    const newToken = generateToken(decoded.id, decoded.role, process.env.JWT_SECRET);
    res.json({ token: newToken });
});

module.exports = { registerUser, loginUser, refreshAccessToken };