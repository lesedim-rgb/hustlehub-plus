import {
    useEffect,
    useState
} from "react";

import api from "../services/api";
import GigCard from "../components/GigCard";
import Loading from "../components/Loading";

function Gigs() {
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
            setLoading(true);

            const response =
                await api.get("/gigs");

            setGigs(
                response.data.gigs
            );

        } catch (error) {

            setError(
                error.response?.data?.error ||
                "Unable to load gigs."
            );

        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return <Loading />;
    }

    return (
        <div className="container">

            <h1>
                Available Gigs
            </h1>

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            {gigs.length === 0 ? (
                <p>
                    No gigs are currently available.
                </p>
            ) : (
                <div className="gig-grid">

                    {gigs.map((gig) => (
                        <GigCard
                            key={gig._id}
                            gig={gig}
                        />
                    ))}

                </div>
            )}

        </div>
    );
}

export default Gigs;