const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
    staffName: {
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
    department: {
        type: String,
        required: true
    },
    designation: {
        type: String,
        required: true
    },
    salary: {
        type: Number,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Staff', staffSchema);