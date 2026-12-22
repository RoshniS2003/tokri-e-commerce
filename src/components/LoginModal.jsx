
import { useState } from "react";

function LoginModal({ onClose, onLoginSuccess }) {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const userData = {
      name: isSignup
        ? name.trim()
        : email.split("@")[0],
      email: email.trim(),
    };

    onLoginSuccess(userData);
  };

  return (
    <div className="modal-overlay">
      <div className="login-modal">
        <button
          className="modal-close"
          onClick={onClose}
          type="button"
        >
          ✕
        </button>

        <h2>
          {isSignup ? "Create Account" : "Welcome to Tokri"}
        </h2>

        <p>Shop your everyday essentials with us.</p>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />

          <button
            type="submit"
            className="login-submit"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="signup-text">
          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default LoginModal;
