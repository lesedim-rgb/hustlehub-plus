import {
    useState
} from "react";

import {
    useNavigate
} from "react-router-dom";

import api from "../services/api";

function CreateGig() {
    const navigate = useNavigate();

    const [form, setForm] =
        useState({
            title: "",
            description: "",
            category: "",
            price: ""
        });

    const [error, setError] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    function handleChange(event) {
        setForm({
            ...form,
            [event.target.name]:
                event.target.value
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        if (
            !form.title ||
            !form.description ||
            !form.category ||
            !form.price
        ) {
            setError(
                "Please complete all fields."
            );
            return;
        }

        if (
            Number(form.price) <= 0
        ) {
            setError(
                "Price must be greater than zero."
            );
            return;
        }

        try {

            setLoading(true);

            await api.post(
                "/gigs",
                {
                    title: form.title,
                    description:
                        form.description,
                    category:
                        form.category,
                    price:
                        Number(form.price)
                }
            );

            navigate("/my-gigs");

        } catch (error) {

            setError(
                error.response?.data?.error ||
                "Unable to create gig."
            );

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="form-container">

            <h1>
                Create a Gig
            </h1>

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
            >

                <label>
                    Title
                </label>

                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="e.g. Professional Website Design"
                    required
                />

                <label>
                    Description
                </label>

                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe your service..."
                    rows="6"
                    required
                />

                <label>
                    Category
                </label>

                <input
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    placeholder="Web Development"
                    required
                />

                <label>
                    Price (R)
                </label>

                <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    min="1"
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading
                        ? "Creating..."
                        : "Create Gig"}
                </button>

            </form>

        </div>
    );
}

export default CreateGig;
