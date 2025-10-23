import React from "react";
import { useNavigate } from "react-router-dom";

function PatientDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div style={styles.container}>
      <h2>Patient Dashboard</h2>
      <p><b>Name:</b> {user.firstName} {user.lastName}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Username:</b> {user.username}</p>
      <p><b>Address:</b> {user.address}, {user.city}, {user.state} - {user.pincode}</p>
      <button onClick={() => navigate("/login")} style={styles.button}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  container: { textAlign: "center" },
  button: {
    marginTop: "10px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    padding: "8px",
    cursor: "pointer",
  },
};

export default PatientDashboard;
