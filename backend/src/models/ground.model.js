const mongoose = require('mongoose');

const GroundSchema = new mongoose.Schema({
    location: {
        type: {
            enum: ['point'],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },
    // Add other ground field definitions here
    isActive: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model('Ground', GroundSchema);