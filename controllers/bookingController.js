
const Booking = require("../models/Booking");

// Create New Booking
const createBooking = async (req, res) => {
    try {

        const { name, email, eventType, eventDate } = req.body;

        // Check required fields
        if (!name || !email || !eventType || !eventDate) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields!"
            });
        }

        // Check email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email!"
            });
        }

        // Check event date
        const selectedDate = new Date(eventDate);

        if (isNaN(selectedDate.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Invalid event date!"
            });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            return res.status(400).json({
                success: false,
                message: "Please select a future date!"
            });
        }

        // Save Booking in MongoDB
        const newBooking = new Booking({
            name,
            email,
            eventType,
            eventDate: selectedDate
        });

        await newBooking.save();

        // Success Response
        res.status(201).json({
            success: true,
            message: "Your event booking was successful!",
            booking: newBooking
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = { createBooking };
