const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        trim: true
    },

    eventType: {
        type: String,
        required: true,
        enum: ["Wedding", "Birthday", "Concert"]
    },

    eventDate: {
        type: Date,
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);