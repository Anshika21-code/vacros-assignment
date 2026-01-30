import { useState } from "react";
import "./Login.css";

export default function Login({ setToken }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await fetch("http://localhost:5000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    setToken(data.token);
  };

  return (
    <div className="login-bg">
      <div className="login-box">
        <div className="login-icon">🔐</div>
        <h2>Welcome Back</h2>

        <p className="subtitle">
          Connect with your annotations and continue your work.
        </p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login}>Log In</button>

        <p className="forgot">Forgot your password?</p>

        <div className="divider">
          <span></span>
          <p>or</p>
          <span></span>
        </div>

        <div className="google-btn">
          Continue with Google
        </div>

        <p className="signup">
          Don’t have an account? <span>Sign Up</span>
        </p>
      </div>
    </div>
  );
}
