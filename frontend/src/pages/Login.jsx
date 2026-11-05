import {
    useState
} from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Login() {
    const navigate = useNavigate();

    const {
        login
    } = useAuth();

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [error, setError] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        if (!email || !password) {
            setError(
                "Email and password are required."
            );
            return;
        }

        try {
            setLoading(true);

            const result =
                await login(
                    email,
                    password
                );

            if (
                result.user.role ===
                "FREELANCER"
            ) {
                navigate("/dashboard");
            } else {
                navigate("/");
            }

        } catch (error) {

            setError(
                error.response?.data?.error ||
                "Login failed."
            );

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="form-container">

            <h1>
                Login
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
                    Email
                </label>

                <input
                    type="email"
                    value={email}
                    onChange={(event) =>
                        setEmail(event.target.value)
                    }
                    placeholder="you@example.com"
                    required
                />

                <label>
                    Password
                </label>

                <input
                    type="password"
                    value={password}
                    onChange={(event) =>
                        setPassword(event.target.value)
                    }
                    placeholder="Your password"
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading
                        ? "Logging in..."
                        : "Login"}
                </button>

            </form>

            <p>
                Don't have an account?{" "}
                <Link to="/register">
                    Register
                </Link>
            </p>

        </div>
    );
}

export default Login;