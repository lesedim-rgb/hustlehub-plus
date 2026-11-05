const { body } = require("express-validator");

const registerValidation = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required.")
        .isLength({ min: 2, max: 50 })
        .withMessage("Name must be between 2 and 50 characters.")
        .matches(/^[A-Za-zÀ-ÿ' -]+$/)
        .withMessage("Name contains invalid characters."),

    body("email")
        .trim()
        .normalizeEmail()
        .isEmail()
        .withMessage("A valid email address is required.")
        .isLength({ max: 100 })
        .withMessage("Email address is too long."),

    body("password")
        .isString()
        .withMessage("Password must be a string.")
        .isLength({ min: 8, max: 128 })
        .withMessage("Password must be between 8 and 128 characters.")
        .matches(/[A-Z]/)
        .withMessage("Password must contain at least one uppercase letter.")
        .matches(/[a-z]/)
        .withMessage("Password must contain at least one lowercase letter.")
        .matches(/[0-9]/)
        .withMessage("Password must contain at least one number."),

    body("role")
        .optional()
        .trim()
        .toLowerCase()
        .isIn(["client", "freelancer"])
        .withMessage("Role must be either client or freelancer.")
];

const loginValidation = [
    body("email")
        .trim()
        .normalizeEmail()
        .isEmail()
        .withMessage("A valid email address is required."),

    body("password")
        .isString()
        .notEmpty()
        .withMessage("Password is required.")
];

module.exports = {
    registerValidation,
    loginValidation
};