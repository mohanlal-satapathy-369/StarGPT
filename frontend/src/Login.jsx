import { useState } from "react";

function Login({onLogin, switchToRegister}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async() => {
        try {
            const res = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({email, password})
            });
            const data = await res.json();
            if(data.token) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("email", data.email);
                onLogin();
            } else {
                setError(data.error);
            }
        } catch(err) {
            setError("Something went wrong");
        }
    };

    return (
        <div className="auth-container">
            <h2>Login to StarGPT</h2>
            {error && <p className="error">{error}</p>}
            <input type="email" placeholder="Email" value={email}
                onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password}
                onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
            <p>Don't have an account? <span onClick={switchToRegister}>Register</span></p>
        </div>
    );
}

export default Login;