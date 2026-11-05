const { body } = require("express-validator");

const bookingValidation = [
    body("gigId")
        .trim()
        .notEmpty()
        .withMessage("Gig ID is required.")
];

module.exports = bookingValidation;