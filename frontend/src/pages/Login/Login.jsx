import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {

        try {

            const res = await axios.post("http://localhost:3000/login", {
                email,
                password
            });

            alert(res.data.message);

            navigate("/home");

        } catch (err) {

            alert(err.response?.data?.message || "Login Failed");

        }

    };

    return (
        <div>

            <h2>Login</h2>

            <input
                type="email"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <button onClick={login}>
                Login
            </button>

            <br /><br />

            <Link to="/signup">
                Create Account
            </Link>

        </div>
    );
}

export default Login;