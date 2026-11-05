const express = require("express");

const {
    authenticateToken
} = require("../middleware/authMiddleware");

const Transaction = require(
    "../models/Transaction"
);

const router = express.Router();

router.get(
    "/my",
    authenticateToken,
    async (req, res, next) => {

        try {

            const transactions =
                await Transaction.find({
                    $or: [
                        {
                            client: req.user.id
                        },
                        {
                            freelancer: req.user.id
                        }
                    ]
                })
                    .populate(
                        "booking"
                    )
                    .sort({
                        createdAt: -1
                    });

            res.status(200).json({
                transactions
            });

        } catch (error) {
            next(error);
        }
    }
);

module.exports = router;