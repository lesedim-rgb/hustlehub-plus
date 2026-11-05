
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

