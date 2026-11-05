const mongoose = require("mongoose");
const Gig = require("../models/Gig");

async function createGig(req, res, next) {

    try {

        const {
            title,
            description,
            category,
            price
        } = req.body;

        const gig = await Gig.create({
            title,
            description,
            category,
            price,
            freelancer: req.user.id
        });

        res.status(201).json({
            message: "Gig created successfully.",
            gig
        });

    } catch (error) {
        next(error);
    }
}

async function getGigs(req, res, next) {

    try {

        const gigs = await Gig.find({
            available: true
        })
            .populate(
                "freelancer",
                "name email"
            )
            .sort({
                createdAt: -1
            });

        res.status(200).json({
            gigs
        });

    } catch (error) {
        next(error);
    }
}

async function getGigById(req, res, next) {

    try {

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                error: "Invalid gig ID."
            });
        }

        const gig = await Gig.findById(
            req.params.id
        ).populate(
            "freelancer",
            "name email"
        );

        if (!gig) {
            return res.status(404).json({
                error: "Gig not found."
            });
        }

        res.status(200).json({
            gig
        });

    } catch (error) {
        next(error);
    }
}

async function updateGig(req, res, next) {

    try {

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                error: "Invalid gig ID."
            });
        }

        const gig = await Gig.findById(
            req.params.id
        );

        if (!gig) {
            return res.status(404).json({
                error: "Gig not found."
            });
        }

        if (
            gig.freelancer.toString() !==
            req.user.id
        ) {
            return res.status(403).json({
                error: "You are not authorised to modify this gig."
            });
        }

        const allowedFields = [
            "title",
            "description",
            "category",
            "price",
            "available"
        ];

        allowedFields.forEach(field => {

            if (req.body[field] !== undefined) {
                gig[field] = req.body[field];
            }

        });

        await gig.save();

        res.status(200).json({
            message: "Gig updated successfully.",
            gig
        });

    } catch (error) {
        next(error);
    }
}

async function deleteGig(req, res, next) {

    try {

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                error: "Invalid gig ID."
            });
        }

        const gig = await Gig.findById(
            req.params.id
        );

        if (!gig) {
            return res.status(404).json({
                error: "Gig not found."
            });
        }

        if (
            gig.freelancer.toString() !==
            req.user.id
        ) {
            return res.status(403).json({
                error: "You are not authorised to delete this gig."
            });
        }

        await gig.deleteOne();

        res.status(200).json({
            message: "Gig deleted successfully."
        });

    } catch (error) {
        next(error);
    }
}

module.exports = {
    createGig,
    getGigs,
    getGigById,
    updateGig,
    deleteGig
};
