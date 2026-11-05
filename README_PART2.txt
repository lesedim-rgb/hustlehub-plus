

Important correction
The backend GET /api/gigs currently returns all available gigs, not specifically the logged-in freelancer's gigs. Therefore, the MyGigs.jsx code above is not sufficient for proper ownership display.

We should add a backend endpoint:

GET /api/gigs/my

Then MyGigs.jsx should use that endpoint.

Add this to gigController.js:

async function getMyGigs(req, res, next) {
    try {
        const gigs = await Gig.find({
            freelancer: req.user.id
        }).sort({
            createdAt: -1
        });

        res.status(200).json({
            gigs
        });

    } catch (error) {
        next(error);
    }
}

Add it to the exports:

module.exports = {
    createGig,
    getGigs,
    getGigById,
    getMyGigs,
    updateGig,
    deleteGig
};

Then in gigRoutes.js, import getMyGigs and add this before /:id:

router.get(
    "/my",
    authenticateToken,
    requireRole("FREELANCER"),
    getMyGigs
);

Then change MyGigs.jsx:

const response =
    await api.get("/gigs/my");

setGigs(response.data.gigs);

This is important because /gigs/my is an ownership-specific endpoint.

12. frontend/src/pages/Bookings.jsx
import {
    useEffect,
    useState
} from "react";

import api from "../services/api";

function Bookings() {
    const [bookings, setBookings] =
        useState([]);

    const [transactions, setTransactions] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {

        try {

            const [
                bookingResponse,
                transactionResponse
            ] = await Promise.all([
                api.get("/bookings/my"),
                api.get("/transactions/my")
            ]);

            setBookings(
                bookingResponse.data.bookings
            );

            setTransactions(
                transactionResponse.data.transactions
            );

        } catch (error) {

            setError(
                error.response?.data?.error ||
                "Unable to load bookings."
            );

        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="container">
                <p>Loading bookings...</p>
            </div>
        );
    }

    return (
        <div className="container">

            <h1>
                My Bookings
            </h1>

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            {bookings.length === 0 ? (
                <p>
                    You have no bookings yet.
                </p>
            ) : (

                bookings.map((booking) => (
                    <div
                        className="booking-card"
                        key={booking._id}
                    >

                        <h3>
                            {booking.gig?.title}
                        </h3>

                        <p>
                            Freelancer:{" "}
                            {booking.freelancer?.name}
                        </p>

                        <p>
                            Amount: R
                            {booking.amount}
                        </p>

                        <p>
                            Status:{" "}
                            {booking.status}
                        </p>

                        <p>
                            Booked:{" "}
                            {new Date(
                                booking.createdAt
                            ).toLocaleString()}
                        </p>

                    </div>
                ))

            )}

            <h2>
                Transactions
            </h2>

            {transactions.map(
                (transaction) => (
                    <div
                        className="transaction-card"
                        key={transaction._id}
                    >

                        <p>
                            Transaction ID:{" "}
                            {transaction._id}
                        </p>

                        <p>
                            Amount: R
                            {transaction.amount}
                        </p>

                        <p>
                            Status:{" "}
                            {transaction.status}
                        </p>

                    </div>
                )
            )}

        </div>
    );
}

export default Bookings;

13. frontend/src/pages/Dashboard.jsx
This is the freelancer dashboard.

14. frontend/src/App.jsx
Now connect all those pages together.

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import {
    AuthProvider
} from "./context/AuthContext";

import Navbar from "./components/Navbar";

import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Gigs from "./pages/Gigs";
import GigDetails from "./pages/GigDetails";
import CreateGig from "./pages/CreateGig";
import MyGigs from "./pages/MyGigs";
import Bookings from "./pages/Bookings";
import Dashboard from "./pages/Dashboard";

function App() {
    return (
        <AuthProvider>

            <BrowserRouter>

                <Navbar />

                <main>

                    <Routes>

                        <Route
                            path="/"
                            element={<Gigs />}
                        />

                        <Route
                            path="/login"
                            element={<Login />}
                        />

                        <Route
                            path="/register"
                            element={<Register />}
                        />

                        <Route
                            path="/gigs/:id"
                            element={
                                <ProtectedRoute>
                                    <GigDetails />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/create-gig"
                            element={
                                <ProtectedRoute
                                    role="FREELANCER"
                                >
                                    <CreateGig />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/my-gigs"
                            element={
                                <ProtectedRoute
                                    role="FREELANCER"
                                >
                                    <MyGigs />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute
                                    role="FREELANCER"
                                >
                                    <Dashboard />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/bookings"
                            element={
                                <ProtectedRoute
                                    role="CLIENT"
                                >
                                    <Bookings />
                                </ProtectedRoute>
                            }
                        />

                    </Routes>

                </main>

            </BrowserRouter>

        </AuthProvider>
    );
}

export default App;

15. frontend/src/main.jsx
Replace the Vite default with:

import {
    StrictMode
} from "react";

import {
    createRoot
} from "react-dom/client";

import App from "./App";

import "./index.css";

HustleHub+
Secure Full-Stack Freelance Marketplace
HustleHub+ is a secure full-stack freelance marketplace developed using the MERN stack. The application allows clients to browse and book freelance services, while freelancers can create and manage gigs, view bookings, and track income.

This project extends the Part 1 backend by adding a React frontend, marketplace functionality, authentication, authorisation, security controls, and automated testing.

1. Features
Clients
Register and log in

Browse available gigs

View gig details

Book gigs

View bookings

View transaction records

Freelancers
Register and log in

Create gigs

View their own gigs

Update their own gigs

Delete their own gigs

View bookings for their gigs

Track income generated from bookings

Marketplace
Gig creation and management

Gig browsing

Booking functionality

Simulated booking confirmation

Transaction record creation

Freelancer income tracking

2. Technology Stack
Backend
Node.js

Express.js

MongoDB

Mongoose

JWT

bcrypt

express-validator

Helmet

CORS

express-rate-limit

Frontend
React

Vite

React Router

Axios

Testing
Jest

Supertest

Postman

Newman

React Testing Library

Vitest

3. Project Structure
HustleHub+
│
├── backend/
│    src/
│    controllers/
│    middleware/
│    models/
│    routes/
│    services/
│    tests/
│   app.js
│    server.js
│   
│    postman/
│    certificates/
│  .env
│ package.json
│
├── frontend/
│   src/
│    components/
│    context/
│    pages/
│    services/
│    App.jsx
│    main.jsx
│   │
│    package.json
│
└── README.md

4. Security
Security is applied throughout the application.

JWT Authentication
Protected routes require a valid JWT.

The token is sent using:

Authorization: Bearer <token>

Invalid or expired tokens are rejected.

Role-Based Access Control
The application supports:

CLIENT

FREELANCER

Role-based middleware prevents users from accessing functionality that is not authorised for their role.

Resource Ownership
Freelancers can only modify or delete their own gigs.

The backend verifies that the authenticated user's ID matches the owner of the requested resource.

Input Validation and Sanitisation
User input is validated using express-validator.

Validation is applied to information such as:

Names

Email addresses

Passwords

Roles

Gig information

Prices

Invalid input is rejected with appropriate error responses.

Rate Limiting
express-rate-limit is used to reduce excessive requests.

Rate limiting is applied to API routes, with sensitive operations such as authentication and booking protected against excessive requests.

Security Headers
Helmet is used to configure security-related HTTP headers.

A Content Security Policy is also configured to reduce the risk of malicious scripts and other web-based attacks.

HTTPS
The backend uses HTTPS during development with local certificates.

5. Environment Variables
Create a .env file inside the backend directory.

Example:

PORT=3443
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

The .env file must not be committed to GitHub.

The .gitignore file should include:

node_modules/
.env
coverage/
*.log

6. Installation
Backend
Open a terminal and run:

cd backend
npm install

Start the backend:

npm run dev

The backend runs at:

https://localhost:3443

The API health endpoint is:

https://localhost:3443/api/health

Frontend
Open another terminal:

cd frontend
npm install

Start the React application:

npm run dev

The frontend normally runs at:

http://localhost:5173

7. Application Flow
The main application flow is:

Register
   ↓
Login
   ↓
JWT Authentication
   ↓
Browse Gigs
   ↓
View Gig
   ↓
Create Booking
   ↓
Booking Confirmation
   ↓
Transaction Created
   ↓
Freelancer Income Updated

8. Testing
Backend Tests
Backend tests use Jest and Supertest.

Run:

npm test

Tests cover areas such as:

Authentication

Protected routes

Validation

Role-based access

Gig management

Booking functionality

Error handling

Frontend Tests
Frontend tests demonstrate component rendering and user interaction.

Run:

npx vitest run

Frontend tests cover areas such as:

Login rendering

Registration rendering

Form interaction

Button interaction

Basic user interface behaviour

9. Postman Testing
A Postman collection is included in the project.

The collection tests important endpoints including:

POST /api/auth/register
POST /api/auth/login

GET /api/users/me

GET /api/gigs
GET /api/gigs/:id
GET /api/gigs/my
POST /api/gigs
PUT /api/gigs/:id
DELETE /api/gigs/:id

POST /api/bookings
GET /api/bookings/my
GET /api/bookings/freelancer

GET /api/transactions/my

The exact endpoints correspond to the routes implemented in the final backend.

10. Newman
Newman is used to execute the Postman collection from the command line.

Run:

npx newman run postman/HustleHub-Part2.postman_collection.json

Newman results are used as evidence that the API endpoints and security controls have been tested.

11. Security Test Cases
The following security scenarios are tested:

Test	Expected Result
Protected endpoint without JWT	401 Unauthorized
Invalid JWT	401 Unauthorized
Incorrect user role	403 Forbidden
User accesses another user's resource	403 Forbidden
Invalid input	400 Bad Request
Excessive requests	429 Too Many Requests
Valid authenticated request	Successful response

12. Demonstration Video
The demonstration video shows the complete application flow:

User registration

User login

Freelancer creates a gig

Client browses gigs

Client views a gig

Client creates a booking

Booking confirmation is displayed

Transaction record is created

Freelancer views the booking

Freelancer views generated income

Security/authorisation functionality is demonstrated

Demo Video:
[Insert demonstration video link here]

13. Screenshots
The submission includes screenshots demonstrating:

Registration

Login

Gig browsing

Gig creation

Gig details

Booking confirmation

Client bookings

Freelancer dashboard

Transaction records

Postman tests

Newman results

Frontend test results

Security testing

14. GitHub Repository
The complete source code, README, Postman collection, tests, and supporting files are available in the GitHub repository.

GitHub Repository:
[Insert GitHub repository link here]

15. Conclusion
HustleHub+ demonstrates a secure full-stack freelance marketplace using React, Node.js, Express, and MongoDB.

The application implements authentication, role-based access control, resource ownership, input validation, sanitisation, rate limiting, security headers, HTTPS, marketplace functionality, transaction tracking, and automated testing.