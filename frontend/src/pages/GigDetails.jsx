import {
    useEffect,
    useState
} from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function GigDetails() {
    const {
        id
    } = useParams();

    const navigate = useNavigate();

    const {
        user
    } = useAuth();

    const [gig, setGig] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [booking, setBooking] =
        useState(false);

    const [message, setMessage] =
        useState("");

    const [error, setError] =
        useState("");

    useEffect(() => {
        loadGig();
    }, [id]);

    async function loadGig() {
        try {

            const response =
                await api.get(
                    `/gigs/${id}`
                );

            setGig(
                response.data.gig
            );

        } catch (error) {

            setError(
                error.response?.data?.error ||
                "Unable to load gig."
            );

        } finally {
            setLoading(false);
        }
    }

    async function handleBooking() {
        setBooking(true);
        setError("");
        setMessage("");

        try {

            const response =
                await api.post(
                    "/bookings",
                    {
                        gigId: gig._id
                    }
                );

            setMessage(
                "Booking confirmed and transaction created successfully."
            );

        } catch (error) {

            setError(
                error.response?.data?.error ||
                "Booking failed."
            );

        } finally {
            setBooking(false);
        }
    }

    if (loading) {
        return (
            <div className="container">
                <p>Loading gig...</p>
            </div>
        );
    }

    if (error && !gig) {
        return (
            <div className="container">
                <div className="error">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="container">

            <button
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="gig-details">

                <h1>
                    {gig.title}
                </h1>

                <p>
                    {gig.description}
                </p>

                <p>
                    <strong>
                        Category:
                    </strong>{" "}
                    {gig.category}
                </p>

                <p>
                    <strong>
                        Price:
                    </strong>{" "}
                    R{gig.price}
                </p>

                {gig.freelancer && (
                    <p>
                        <strong>
                            Freelancer:
                        </strong>{" "}
                        {gig.freelancer.name}
                    </p>
                )}

                {message && (
                    <div className="success">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="error">
                        {error}
                    </div>
                )}

                {user?.role === "CLIENT" && (
                    <button
                        onClick={handleBooking}
                        disabled={booking}
                    >
                        {booking
                            ? "Booking..."
                            : "Book This Gig"}
                    </button>
                )}

            </div>

        </div>
    );
}

export default GigDetails;

