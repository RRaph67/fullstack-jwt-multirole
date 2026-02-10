import React, { useState } from "react";
import Input from "../atoms/Input";
import Button from "../atoms/Button";
import { useAuth } from "../../store/UseAuth";
import { useNavigate } from "react-router-dom";

const LoginForm = ({ onFinish }) => {
  const loginUser = useAuth((state) => state.loginUser);
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

const handleSubmit = async (e) => {
  e.preventDefault();
  await loginUser(form);

  if (!form.email || !form.password) {
    return alert("Semua field harus diisi dulu");
  }

  const token = useAuth.getState().accessToken;
  if (token && form.email === 'admin999@gmail.com') {
    // kalau parent kasih callback
    onFinish?.();
    navigate("/homeADM");
  } else if (token) {
      onFinish?.();
      navigate("/home");
  }
};

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <Input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(c) => setForm({ ...form, email: c.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <Input
            type="password"
            placeholder="********"
            value={form.password}
            onChange={(c) => setForm({ ...form, password: c.target.value })}
          />
        </div>
        <Button type="submit" variant="btn btn-primary w-100 fw-medium">
          Login Now
        </Button>
      </form>
    </div>
  );
};

export default LoginForm;
