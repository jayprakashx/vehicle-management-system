const mongoose = require('mongoose');

const VehicleSchema = new mongoose.Schema({
    vehicleNumber: { type: String, required: true, unique: true },
    ownerName: { type: String, required: true },
    purpose: { type: String, required: true },
    contact: { type: String, default: 'N/A' },
    entryTime: { type: Date, default: Date.now },
    status: { type: String, enum: ['inside', 'exited'], default: 'inside' },
    exitTime: { type: Date, default: null }
});

VehicleSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Vehicle', VehicleSchema);