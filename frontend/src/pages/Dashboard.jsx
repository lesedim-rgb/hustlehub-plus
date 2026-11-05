import {
    useEffect,
    useState
} from "react";

import api from "../services/api";

function Dashboard() {
    const [data, setData] =
        useState({
            bookings: [],
            totalIncome: 0
        });

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {

        try {

            const response =
                await api.get(
                    "/bookings/freelancer"
                );

            setData(
                response.data
            );

        } catch (error) {

            setError(
                error.response?.data?.error ||
                "Unable to load dashboard."
            );

        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="container">
                <p>Loading dashboard...</p>
            </div>
        );
    }

    return (
        <div className="container">

            <h1>
                Freelancer Dashboard
            </h1>

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            <div className="income-card">

                <h2>
                    Total Income
                </h2>

                <p className="income">
                    R{data.totalIncome}
                </p>

            </div>

            <h2>
                Received Bookings
            </h2>

            {data.bookings.length === 0 ? (
                <p>
                    You have no bookings yet.
                </p>
            ) : (

                data.bookings.map(
                    (booking) => (
                        <div
                            className="booking-card"
                            key={booking._id}
                        >

                            <h3>
                                {booking.gig?.title}
                            </h3>

                            <p>
                                Client:{" "}
                                {booking.client?.name}
                            </p>

                            <p>
                                Email:{" "}
                                {booking.client?.email}
                            </p>

                            <p>
                                Amount: R
                                {booking.amount}
                            </p>

                            <p>
                                Status:{" "}
                                {booking.status}
                            </p>

                        </div>
                    )
                )

            )}

        </div>
    );
}

export default Dashboard;

