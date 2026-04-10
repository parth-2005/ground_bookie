const mongoose = require('mongoose');

const BookingSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    ground: { type: Schema.Types.ObjectId, ref: 'Ground', required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    status: { type: String, enum: ['Pending', 'Confirmed', 'Rejected', 'Cancelled'], default: 'Pending' },
    qrHash: { type: String, unique: true, sparse: true },
    createdAt: { type: Date, default: Date.now }
});

// Index for fast querying by time slot
BookingSchema.index({ ground: 1, startTime: 1, endTime: 1 });
// Index for user's bookings
BookingSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Booking', BookingSchema);