import { useState } from "react";

function Register({onLogin, switchToLogin}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleRegister = async() => {
        try {
            const res = await fetch("http://localhost:8080/api/auth/register", {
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
            <h2>Register to StarGPT</h2>
            {error && <p className="error">{error}</p>}
            <input type="email" placeholder="Email" value={email}
                onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password}
                onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handleRegister}>Register</button>
            <p>Already have an account? <span onClick={switchToLogin}>Login</span></p>
        </div>
    );
}

export default Register;