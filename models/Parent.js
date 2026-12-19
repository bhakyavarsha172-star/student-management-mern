const mongoose = require('mongoose');

const parentSchema = new mongoose.Schema({
    parentName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        required: true
    },
    occupation: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    studentName: {
        type: String,
        required: true
    },
    relationship: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Parent', parentSchema);