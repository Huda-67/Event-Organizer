
const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

router.post("/", async (req, res) => {
    try {
        const { name, email, eventType, eventDate } = req.body;

        const newBooking = new Booking({
            name,
            email,
            eventType,
            eventDate
        });

        await newBooking.save();

        return res.status(201).json({
            success: true,
            message: "Booking Submitted Successfully!"
        });

    } catch (error) {
        console.error("Booking Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Booking could not be saved."
        });
    }
});

module.exports = router;
