import React, { useEffect, useState } from "react";
import { useForm } from "../../store/UseForm";
import Button from "../atoms/Button";
import Input from "../atoms/Input";
import { useAuth } from "../../store/UseAuth";
import { useNavigate } from "react-router-dom";

const AdminForm = ({ onFinish, onEdit }) => {
  const addUser = useForm((state) => state.addUser);
  const updateUser = useForm((state) => state.updateUser);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confPassword: "",
    role: "user",
  });

  useEffect(() => {
    if (onEdit) {
      setForm({
        name: onEdit.name,
        email: onEdit.email,
        password: "",
        confPassword: "",
        role: onEdit.role,
      });
    }
  }, [onEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.confPassword
    ) {
      return alert("Semua field harus diisi dulu");
    }
    if (form.password !== form.confPassword) {
      return alert("Password dan konfirm password harus sama");
    }

    const token = useAuth.getState().accessToken;
    if (token) {
      if (onEdit) {
        updateUser(onEdit.id, { ...onEdit, ...form });
      } else {
        addUser(form);
      }
    }

    if (form.password !== form.confPassword)
      return alert("Password dan konfirm password tidak sesuai");
    setForm({
      name: "",
      email: "",
      password: "",
      confPassword: "",
      role: "user",
    });
    onFinish?.();
    navigate("/homeADM");
  };
  return (
    <form
      className="p-3 bg-white rounded-3 shadow-sm mb-4"
      onSubmit={handleSubmit}
    >
      <Input
        value={form.name}
        placeholder={"Abdul Bradpit"}
        onChange={(c) => setForm({ ...form, name: c.target.value })}
        type="text"
      />
      <Input
        value={form.email}
        placeholder={"example@gmail.com"}
        onChange={(c) => setForm({ ...form, email: c.target.value })}
        type="email"
      />
      <Input
        value={form.password}
        placeholder={"*******"}
        onChange={(c) => setForm({ ...form, password: c.target.value })}
        type="password"
      />
      <Input
        value={form.confPassword}
        placeholder={"********"}
        onChange={(c) => setForm({ ...form, confPassword: c.target.value })}
        type="password"
      />
      <select
        className="form-select border shadow-sm rounded-3 px-3 py-2 my-2"
        value={form.role}
        onChange={(c) => setForm({ ...form, role: c.target.value })}
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <Button type="submit" variant={onEdit ? "warning" : "primary"}>
        {onEdit ? "Update" : "Tambah User"}
      </Button>
    </form>
  );
};

export default AdminForm;
