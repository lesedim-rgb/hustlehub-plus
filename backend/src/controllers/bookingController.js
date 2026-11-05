const mongoose = require("mongoose");

const Gig = require("../models/Gig");
const Booking = require("../models/Booking");
const Transaction = require("../models/Transaction");

async function createBooking(req, res, next) {

    try {

        const { gigId } = req.body;

        if (
            !gigId ||
            !mongoose.Types.ObjectId.isValid(gigId)
        ) {
            return res.status(400).json({
                error: "A valid gig ID is required."
            });
        }

        const gig = await Gig.findById(gigId);

        if (!gig) {
            return res.status(404).json({
                error: "Gig not found."
            });
        }

        if (!gig.available) {
            return res.status(400).json({
                error: "This gig is not currently available."
            });
        }

        if (
            gig.freelancer.toString() ===
            req.user.id
        ) {
            return res.status(400).json({
                error: "You cannot book your own gig."
            });
        }

        const existingBooking =
            await Booking.findOne({
                client: req.user.id,
                gig: gig._id,
                status: "CONFIRMED"
            });

        if (existingBooking) {
            return res.status(409).json({
                error: "You have already booked this gig."
            });
        }

        const booking = await Booking.create({
            client: req.user.id,
            gig: gig._id,
            freelancer: gig.freelancer,
            amount: gig.price,
            status: "CONFIRMED"
        });

        const transaction =
            await Transaction.create({
                booking: booking._id,
                client: req.user.id,
                freelancer: gig.freelancer,
                amount: gig.price,
                type: "BOOKING",
                status: "COMPLETED"
            });

        res.status(201).json({
            message: "Booking confirmed.",
            booking,
            transaction
        });

    } catch (error) {
        next(error);
    }
}

async function getMyBookings(req, res, next) {

    try {

        const bookings = await Booking.find({
            client: req.user.id
        })
            .populate("gig")
            .populate(
                "freelancer",
                "name email"
            )
            .sort({
                createdAt: -1
            });

        res.status(200).json({
            bookings
        });

    } catch (error) {
        next(error);
    }
}

async function getFreelancerBookings(
    req,
    res,
    next
) {

    try {

        const bookings = await Booking.find({
            freelancer: req.user.id
        })
            .populate(
                "gig"
            )
            .populate(
                "client",
                "name email"
            )
            .sort({
                createdAt: -1
            });

        const totalIncome = bookings.reduce(
            (total, booking) =>
                total + booking.amount,
            0
        );

        res.status(200).json({
            bookings,
            totalIncome
        });

    } catch (error) {
        next(error);
    }
}

module.exports = {
    createBooking,
    getMyBookings,
    getFreelancerBookings
};