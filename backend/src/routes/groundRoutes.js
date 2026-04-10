const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const Ground = require('../models/ground.model');

/**
 * @desc    Get all grounds (for listing on public view)
 * @handler asyncHandler
 * @req      None
 * @res      Array of Ground objects
*/
const getGroundsById = asyncHandler(async (req, res) => {
    // Implementation: Check Redis cache before hitting DB (Caching directive)
    // For now, just fetching all items.
    const grounds = await Ground.find({}).select('-__v'); // Hide mongoose version key

    res.status(200).json(grounds);
});

/**
 * @desc    Create a new ground
 * @handler asyncHandler
 * @protect Middleware ensures user is logged in
 * @admin Middleware ensures user is admin
 * @req      {name, type, imageUrl, location}
 * @res      Ground object
*/
const createGround = asyncHandler(async (req, res) => {
    // Add validation for location data here
    const { name, type, imageUrl, location } = req.body;

    const ground = await Ground.create({
        name,
        type,
        imageUrl,
        location: location ? location : null,
        status: 'Available' // Admin should probably set status too, but for now, default to 'Available'
    });

    res.status(201).json(ground);
});

module.exports = router;