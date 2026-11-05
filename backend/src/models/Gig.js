const mongoose = require("mongoose");

const gigSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 5,
            maxlength: 100
        },

        description: {
            type: String,
            required: true,
            trim: true,
            minlength: 20,
            maxlength: 2000
        },

        category: {
            type: String,
            required: true,
            trim: true,
            maxlength: 50
        },

        price: {
            type: Number,
            required: true,
            min: 1
        },

        freelancer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        available: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Gig", gigSchema);