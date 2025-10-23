import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("No user found. Please signup first.");
      return;
    }

    if (user.email === loginData.email && user.password === loginData.password) {
      alert("Login Successful!");
      if (user.userType === "Doctor") navigate("/doctor-dashboard");
      else navigate("/patient-dashboard");
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>
      <form onSubmit={handleLogin} style={styles.form}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>
      <p>
        Don't have an account?{" "}
        <span
          onClick={() => navigate("/")}
          style={{ color: "blue", cursor: "pointer" }}
        >
          Signup
        </span>
      </p>
    </div>
  );
}

const styles = {
  container: { width: "300px", margin: "auto", textAlign: "left" },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  button: {
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    padding: "8px",
    cursor: "pointer",
  },
};

export default Login;
