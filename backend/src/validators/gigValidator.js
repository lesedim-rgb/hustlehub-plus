const { body } = require("express-validator");

const gigValidation = [
    body("title")
        .trim()
        .isLength({
            min: 5,
            max: 100
        })
        .withMessage(
            "Title must be between 5 and 100 characters."
        ),

    body("description")
        .trim()
        .isLength({
            min: 20,
            max: 2000
        })
        .withMessage(
            "Description must be between 20 and 2000 characters."
        ),

    body("category")
        .trim()
        .isLength({
            min: 2,
            max: 50
        })
        .withMessage(
            "Category must be between 2 and 50 characters."
        ),

    body("price")
        .isFloat({
            min: 1
        })
        .withMessage(
            "Price must be at least 1."
        )
];

module.exports = gigValidation;