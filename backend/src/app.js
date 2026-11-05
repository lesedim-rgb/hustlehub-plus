const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const protectedRoutes = require("./routes/protectedRoutes");
const gigiRoutes = require("./routes/gigRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const transactionRoutes = require("./routes/bookingRoutes");

const errorHandler = require("./middleware/errorMiddleware");


const app = express();

app.use
    (helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                scriptSrc: ["'self'"],
                styleSrc: ["'self'", "'unsafe-inline'"],
                imgSrc: ["'self'", "data:", "https:"],
                connectSrc: ["'self'", "https"]
            }
        }
    })
);


app.use(cors());
app.use(express.json({ limit: "10kb" }));

const apilimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,

    message: {
        error: "Too many requests. Please try again later"
    }
});

app.use("/api/", apilimiter);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "HustleHub+ API is running"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/protected", protectedRoutes);

app.use("/api/gigs", gigRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/transactions", transactionRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: "Endpoint not found."
    });
});

app.use(errorHandler);

module.exports = app;