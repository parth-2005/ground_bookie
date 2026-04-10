const Ground = require('../models/ground.model');

/**
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<Object>}
 */
const createGround = async (req, res) => {
    try {
        const groundData = req.body;
        const newGround = new Ground(groundData);
        const savedGround = await newGround.save();
        res.status(201).json(savedGround);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<Array<Object>>}
 */
const getGroundsById = async (req, res) => {
    try {
        const { grounds } = req.params;
        if (!grounds) {
            return res.status(400).json({ message: "Ground ID(s) are required in the request parameters." });
        }

        // Assuming grounds can be a single ID or a comma-separated list
        const ids = Array.isArray(grounds) ? grounds : grounds.split(',');
        
        const groundsList = await Ground.find({ 
            _id: { $in: ids }, 
            isActive: true 
        });

        res.status(200).json(groundsList);
    } catch (error) {
        res.status(500).json({ message: "Error fetching grounds", error: error.message });
    }
};

module.exports = {
    createGround,
    getGroundsById,
};