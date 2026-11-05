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

