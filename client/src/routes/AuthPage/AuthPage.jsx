import "./AuthPage.css";
import Images from "../../components/Images/Images";
import { useState } from "react";

function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");

  return (
    <div className="auth-page">
      <div className="auth-container">
        <Images src="/general/logo.png" w={36} h={36} alt="" />
        <h1>{isRegister ? "Create an account" : "Login to your account"}</h1>
        {isRegister ? (
          <form key="register">
            <div className="form-group">
              <label htmlFor="Username">Username</label>
              <input
                type="username"
                placeholder="Enter your username"
                required
                name="username"
                id="username"
              />
            </div>
            <div className="form-group">
              <label htmlFor="DisplayName">Name</label>
              <input
                type="displayName"
                placeholder="Enter your display name"
                required
                name="displayName"
                id="displayName"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
                name="email"
                id="email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                required
                name="password"
                id="password"
              />
            </div>
            <button type="submit">Register</button>
            <p onClick={() => setIsRegister(!isRegister)}>
              Do you have an account? <b>Login</b>
            </p>
            {error && <p className="error">{error}</p>}
          </form >
        ) : (
          <form key="login">
            <div className="form-group">
              <label htmlFor="">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
                name="email"
                id="email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                required
                name="password"
                id="password"
              />
            </div>
            <button type="submit">Login</button>
            <p onClick={() => setIsRegister(!isRegister)}>
              Don't have an account? <b>Register</b>
            </p>
            {error && <p className="error">{error}</p>}
          </form>
        )}
      </div>
    </div>
  );
}

export default AuthPage;
