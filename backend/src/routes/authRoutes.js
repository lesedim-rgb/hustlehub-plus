const express = require("express");
const { body, validationResult } = require("express-validator");

const router = express.Router();

const registerValidation = [
    body("name")
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage("Name must be between 2 and 50 characters."),

    body("email")
        .trim()
        .isEmail()
        .withMessage("A valid email address is required.")
        .normalizeEmail(),

    body("password")
        .isLength({ min: 8, max: 128 })
        .withMessage("Password must be between 8 and 128 characters."),

    body("role")
        .optional()
        .isIn(["CLIENT", "FREELANCER"])
        .withMessage("Invalid role.")
];

const authService = require("../services/authService");

const rateLimit = require("express-rate-limit");

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10, 
    standardHeaders: true,
    legacyHeaders: false,

    message: {
        error: "Too many authentication attempts. Please try again later."
    }
});

router.post(
    "/register",
    authLimiter,
    registerValidation,
    async (req, res, next) => {
        try {
            const errors = validationResult(req);

            if (!errors.isEmpty()) {
                return res.status(400).json({
                    error: "Invalid input.",
                    details: errors.array().map(error => ({
                        field: error.path,
                        message: error.msg
                    }))
                });
            }

            const {
                name,
                email,
                password
            } = req.body;

            const role = "CLIENT";

            const user = await authService.registerUser(
                name,
                email,
                password,
                role
            );

            res.status(201).json({
                message: "User registered successfully.",
                user
            });

        } catch (error) {
            if (error.message === "EMAIL_EXISTS") {
                return res.status(409).json({
                    error: "An account with this email already exists."
                });
            }

            next(error);
        }
    }
);

const loginValidation = [
    body("email")
        .trim()
        .isEmail()
        .withMessage("A valid email address is required.")
        .normalizeEmail(),

    body("password")
        .notEmpty()
        .withMessage("Password is required.")
];

router.post(
    "/login",
    loginValidation,
    async (req, res, next) => {
        try {
            const errors = validationResult(req);

            if (!errors.isEmpty()) {
                return res.status(400).json({
                    error: "Invalid input.",
                    details: errors.array().map(error => ({
                        field: error.path,
                        message: error.msg
                    }))
                });
            }

            const { email, password } = req.body;

            const result = await authService.loginUser(
                email,
                password
            );

            res.status(200).json({
                message: "Login successful.",
                ...result
            });

        } catch (error) {
            if (error.message === "INVALID_CREDENTIALS") {
                return res.status(401).json({
                    error: "Invalid email or password."
                });
            }

            next(error);
        }
    }
);

module.exports = router;