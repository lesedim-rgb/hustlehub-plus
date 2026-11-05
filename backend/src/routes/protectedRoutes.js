const express = require("express");

const router = express.Router();

const {
    authenticateToken,
    requireRole
} = require("../middleware/authMiddleware");

router.get(
    "/protected",
    authenticateToken,
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "You have accessed a protected route.",
            user: req.user
        });
    }
);

router.get(
    "/client-area",
    authenticateToken,
    requireRole("client"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Welcome to the client area.",
            user: req.user
        });
    }
);

router.get(
    "/freelancer-area",
    authenticateToken,
    requireRole("freelancer"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Welcome to the freelancer area.",
            user: req.user
        });
    }
);

router.get(
    "/admin-area",
    authenticateToken,
    requireRole("admin"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Welcome to the admin area.",
            user: req.user
        });
    }
);

module.exports = router;