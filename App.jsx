import { useState } from "react";
import "./App.css";

export default function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setMessage(
      isLogin
        ? "Login form validated successfully!"
        : "Registration form validated successfully!"
    );
  }

  function changeTab(login) {
    setIsLogin(login);
    setMessage("");
  }

  return (
    <main className="page">
      <section className="auth-layout">
        <div className="visual-panel">
          <div className="brand">
            <span className="brand-mark">G</span>
            <div>
              <h1>Griha</h1>
              <span className="brand-subtitle">STAY EASE</span>
            </div>
          </div>

          <div className="hero-copy">
            <span className="eyebrow">FIND YOUR PLACE</span>
            <h2>
              Find your
              <br />
              perfect <span>home.</span>
            </h2>
            <p>
              Beautiful spaces. Memorable stays.
              Discover a place that feels like yours.
            </p>
            <div className="hero-tag">
              <span>✦</span> Rent · Stay · Live Better
            </div>
          </div>

          <div className="visual-footer">
            <div>
              <span className="feature-icon">✓</span>
              <span>Safe & Secure</span>
            </div>
            <div>
              <span className="feature-icon">↗</span>
              <span>Easy Access</span>
            </div>
            <div>
              <span className="feature-icon">♡</span>
              <span>Made for You</span>
            </div>
          </div>
        </div>

        <div className="form-panel">
          <div className="mobile-brand">
            <span className="brand-mark">G</span>
            <span>Griha</span>
          </div>

          <div className="form-heading">
            <span className="eyebrow">
              {isLogin ? "WELCOME BACK" : "YOUR JOURNEY STARTS HERE"}
            </span>
            <h2>{isLogin ? "Welcome back!" : "Create account"}</h2>
            <p>
              {isLogin
                ? "Sign in to continue your journey."
                : "Join Griha and find your perfect stay."}
            </p>
          </div>

          <div className="tabs">
            <button
              type="button"
              className={isLogin ? "tab active" : "tab"}
              onClick={() => changeTab(true)}
            >
              Login
            </button>
            <button
              type="button"
              className={!isLogin ? "tab active" : "tab"}
              onClick={() => changeTab(false)}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="field">
                <label htmlFor="fullname">Full name</label>
                <input
                  id="fullname"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>
            )}

            <div className="field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="password-wrap">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete={
                    isLogin ? "current-password" : "new-password"
                  }
                  minLength={6}
                  required
                />
                <button
                  className="show-password"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {isLogin && (
              <div className="form-options">
                <label className="remember-label">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  className="forgot-link"
                  onClick={() =>
                    setMessage("Password reset requires a backend service.")
                  }
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button type="submit" className="submit-button">
              {isLogin ? "Sign In" : "Create Account"}
              <span> →</span>
            </button>

            {message && (
              <p className="feedback" role="status">
                {message}
              </p>
            )}
          </form>

          <div className="divider">
            <span />
            <p>YOUR SPACE, YOUR STORY</p>
            <span />
          </div>

          <p className="switch-copy">
            {isLogin
              ? "New to Griha?"
              : "Already have an account?"}
            <button
              type="button"
              onClick={() => changeTab(!isLogin)}
            >
              {isLogin ? " Create account" : " Sign in"}
            </button>
          </p>

          <p className="legal">
            By continuing, you agree to our{" "}
            <span>Terms of Service</span> and <span>Privacy Policy</span>.
          </p>
        </div>
      </section>
    </main>
  );
}