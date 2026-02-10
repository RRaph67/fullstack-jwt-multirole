import React from "react";
import LoginForm from "../molecules/LoginForm";

const LoginFull = () => {
  const handleFinish = () => {
    alert("Sukses Login");
  };
  return (
    <div style={{ maxWidth: "auto", width: "100%" }}>
      <h1 className="fw-bold text-primary">Welcome Back</h1>
      <p className="text-secondary">Login your account</p>
      <LoginForm onFinish={handleFinish}></LoginForm>
      <p className="mt-3">
        Don't have an account?
        <a href="/" className="fw-medium text-decoration-none">
          {" "}
          Register
        </a>
      </p>
    </div>
  );
};

export default LoginFull;

