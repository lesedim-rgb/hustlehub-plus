const express = require("express");
const rateLimit = require("express-rate-limit");

const {
    authenticateToken,
    requireRole
} = require("../middleware/authMiddleware");

const validateRequest = require(
    "../middleware/validationMiddleware"
);

const bookingValidation = require(
    "../validators/bookingValidator"
);

const {
    createBooking,
    getMyBookings,
    getFreelancerBookings
} = require("../controllers/bookingController");

const router = express.Router();

const bookingLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        error: "Too many booking attempts. Please try again later."
    }
});

router.post(
    "/",
    bookingLimiter,
    authenticateToken,
    requireRole("CLIENT"),
    bookingValidation,
    validateRequest,
    createBooking
);

router.get(
    "/my",
    authenticateToken,
    requireRole("CLIENT"),
    getMyBookings
);

router.get(
    "/freelancer",
    authenticateToken,
    requireRole("FREELANCER"),
    getFreelancerBookings
);

module.exports = router;