import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance, { getApiErrorMessage } from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";

const initialLogin = {
  email: "",
  password: ""
};

const initialRegister = {
  name: "",
  email: "",
  password: ""
};

function AuthPage() {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [loginForm, setLoginForm] = useState(initialLogin);
  const [registerForm, setRegisterForm] = useState(initialRegister);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    if (isLoginMode) {
      return loginForm.email.trim() && loginForm.password.trim();
    }

    return (
      registerForm.name.trim() &&
      registerForm.email.trim() &&
      registerForm.password.trim().length >= 6
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    if (!validate()) {
      setErrorMessage("Please fill all required fields correctly.");
      return;
    }

    setLoading(true);
    try {
      const endpoint = isLoginMode ? "/auth/login" : "/auth/register";
      const payload = isLoginMode ? loginForm : registerForm;
      const response = await axiosInstance.post(endpoint, payload);
      login(response.data);
      navigate("/books");
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, "Authentication failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="centered-section">
      <div className="form-card">
        <div className="auth-toggle">
          <button
            className={isLoginMode ? "active-tab" : ""}
            onClick={() => setIsLoginMode(true)}
            type="button"
          >
            Login
          </button>
          <button
            className={!isLoginMode ? "active-tab" : ""}
            onClick={() => setIsLoginMode(false)}
            type="button"
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form-grid">
          {!isLoginMode && (
            <label>
              Name
              <input
                type="text"
                value={registerForm.name}
                onChange={(event) =>
                  setRegisterForm({ ...registerForm, name: event.target.value })
                }
                placeholder="Enter your name"
              />
            </label>
          )}

          <label>
            Email
            <input
              type="email"
              value={isLoginMode ? loginForm.email : registerForm.email}
              onChange={(event) =>
                isLoginMode
                  ? setLoginForm({ ...loginForm, email: event.target.value })
                  : setRegisterForm({
                      ...registerForm,
                      email: event.target.value
                    })
              }
              placeholder="Enter your email"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={isLoginMode ? loginForm.password : registerForm.password}
              onChange={(event) =>
                isLoginMode
                  ? setLoginForm({ ...loginForm, password: event.target.value })
                  : setRegisterForm({
                      ...registerForm,
                      password: event.target.value
                    })
              }
              placeholder="Enter your password"
            />
          </label>

          {!isLoginMode && (
            <small className="muted-text">
              Password must be at least 6 characters.
            </small>
          )}

          {errorMessage && <p className="error-text">{errorMessage}</p>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? "Please wait..." : isLoginMode ? "Login" : "Register"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default AuthPage;
