import React from "react";

function Login() {
  return (
    <div className="login-page">
      <h1>STAYEASE</h1>
      <h2>Your journey begins here.</h2>
      <p>
        Discover places, exceptional stays, and unforgettable memories.
      </p>

      <form>
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          required
        />

        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default Login;