import {
    useEffect,
    useState
} from "react";

import api from "../services/api";

function MyGigs() {
    const [gigs, setGigs] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    useEffect(() => {
        loadGigs();
    }, []);

    async function loadGigs() {
        try {

            const response =
                await api.get("/gigs");

            const allGigs =
                response.data.gigs;

            setGigs(allGigs);

        } catch (error) {

            setError(
                error.response?.data?.error ||
                "Unable to load gigs."
            );

        } finally {
            setLoading(false);
        }
    }

    async function deleteGig(id) {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this gig?"
            );

        if (!confirmed) {
            return;
        }

        try {

            await api.delete(
                `/gigs/${id}`
            );

            setGigs(
                gigs.filter(
                    (gig) =>
                        gig._id !== id
                )
            );

        } catch (error) {

            setError(
                error.response?.data?.error ||
                "Unable to delete gig."
            );
        }
    }

    if (loading) {
        return (
            <div className="container">
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div className="container">

            <h1>
                My Gigs
            </h1>

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            {gigs.length === 0 ? (
                <p>
                    You have not created any gigs yet.
                </p>
            ) : (

                <div className="gig-grid">

                    {gigs.map((gig) => (
                        <div
                            className="gig-card"
                            key={gig._id}
                        >

                            <h3>
                                {gig.title}
                            </h3>

                            <p>
                                {gig.description}
                            </p>

                            <p>
                                R{gig.price}
                            </p>

                            <p>
                                Status:{" "}
                                {gig.available
                                    ? "Available"
                                    : "Unavailable"}
                            </p>

                            <button
                                className="danger"
                                onClick={() =>
                                    deleteGig(
                                        gig._id
                                    )
                                }
                            >
                                Delete
                            </button>

                        </div>
                    ))}

                </div>

            )}

        </div>
    );
}

export default MyGigs;
