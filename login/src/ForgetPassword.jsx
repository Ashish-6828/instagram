import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Forget.css";

const ForgetPassword = () => {
  const [step, setStep] = useState(1); 
  const [email, setEmail] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleEmailCheck = () => {
    let users = JSON.parse(localStorage.getItem("user")) || [];
    const userIndex = users.findIndex((u) => u.email === email);

    if (userIndex !== -1) {
      setStep(2);
    } else {
      alert("Email not found ❌");
    }
  };

  const handlePasswordChange = () => {
    let users = JSON.parse(localStorage.getItem("user")) || [];
    const userIndex = users.findIndex((u) => u.email === email);

    if (userIndex !== -1) {
      let user = users[userIndex];

      if (user.password !== oldPassword) {
        alert("Old password is incorrect ❌");
        return;
      }

      if (newPassword !== confirmPassword) {
        alert("New password and confirm password do not match ❌");
        return;
      }

      users[userIndex].password = newPassword;
      localStorage.setItem("user", JSON.stringify(users));
      alert("Password updated successfully ✅");
      navigate("/login");
    }
  };

  return (
    <div className="forget-container">
      <div className="forget-box">
        <h2 className="forget-title">Reset Password</h2>

        {step === 1 && (
          <div className="forget-step">
            <input
              className="forget-input"
              type="email"
              placeholder="Enter registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="forget-btn" onClick={handleEmailCheck}>
              Next
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="forget-step">
            <input
              className="forget-input"
              type="password"
              placeholder="Enter old password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
            <input
              className="forget-input"
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <input
              className="forget-input"
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button className="forget-btn" onClick={handlePasswordChange}>
              Update Password
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgetPassword;
