const express = require("express");

const {
    authenticateToken,
    requireRole
} = require("../middleware/authMiddleware");

const validateRequest = require(
    "../middleware/validationMiddleware"
);

const gigValidation = require(
    "../validators/gigValidator"
);

const {
    createGig,
    getGigs,
    getGigById,
    updateGig,
    deleteGig
} = require("../controllers/gigController");

const router = express.Router();

router.get(
    "/",
    authenticateToken,
    getGigs
);

router.get(
    "/:id",
    authenticateToken,
    getGigById
);

router.post(
    "/",
    authenticateToken,
    requireRole("FREELANCER"),
    gigValidation,
    validateRequest,
    createGig
);

router.put(
    "/:id",
    authenticateToken,
    requireRole("FREELANCER"),
    gigValidation,
    validateRequest,
    updateGig
);

router.delete(
    "/:id",
    authenticateToken,
    requireRole("FREELANCER"),
    deleteGig
);

module.exports = router;