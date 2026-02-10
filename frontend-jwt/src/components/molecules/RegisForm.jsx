import React, { useState } from "react";
import Input from "../atoms/Input";
import Button from "../atoms/Button";
import { useAuth } from "../../store/UseAuth";
import { useNavigate } from "react-router-dom";

const RegisForm = ({ onFinish }) => {
  const registerUser = useAuth((state) => state.registerUser);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confPassword: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await registerUser(form);

    if (!form.name || !form.email || !form.password || !form.confPassword) {
      return alert("Semua field harus diisi dulu");
    }
    if (form.password !== form.confPassword) {
      return alert("Password dan konfirm password harus sama");
    }

    const token = useAuth.getState().accessToken;
    if (token) {
      // kalau parent kasih callback
      onFinish?.();
      navigate("/home");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <Input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(c) => setForm({ ...form, name: c.target.value })}
          />
        </div>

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

        <div className="mb-3">
          <label className="form-label">Confirm Password</label>
          <Input
            type="password"
            placeholder="********"
            value={form.confPassword}
            onChange={(c) => setForm({ ...form, confPassword: c.target.value })}
          />
        </div>

        <Button type="submit" variant="btn btn-primary w-100 fw-medium">
          Register Now
        </Button>
      </form>
    </div>
  );
};

export default RegisForm;

// import React, { useState } from "react";
// import Input from "../atoms/Input";
// import Button from "../atoms/Button";
// import { useForm } from "../../store/UseForm";
// import { useNavigate } from "react-router-dom";

// const RegisForm = ({ onFinish }) => {
//   const registerUser = useForm((state) => state.registerUser);
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confPassword: "",
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     await registerUser(form);
//     const token = useForm.getState().accessToken;
//     if (token) {
//       onFinish?.();
//       navigate("/home");
//     }
//   };

//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <div className="mb-3">
//           <label htmlFor="">Name</label>
//           <Input
//             type="text"
//             placeholder={"Abdul Bradpit"}
//             value={form.name}
//             onChange={(c) => setForm({ ...form, name: c.target.value })}
//           ></Input>
//         </div>
//         <div className="mb-3">
//           <label htmlFor="">Email</label>
//           <Input
//             type="email"
//             placeholder={"example@gmail.com"}
//             value={form.email}
//             onChange={(c) => setForm({ ...form, email: c.target.value })}
//           ></Input>
//         </div>
//         <div className="mb-3">
//           <label htmlFor="">Password</label>
//           <Input
//             type="password"
//             placeholder={"*******"}
//             value={form.password}
//             onChange={(c) => setForm({ ...form, password: c.target.value })}
//           ></Input>
//         </div>
//         <div className="mb-3">
//           <label htmlFor="">Confirm Password</label>
//           <Input
//             type="password"
//             placeholder={"*******"}
//             value={form.confPassword}
//             onChange={(c) => setForm({ ...form, confPassword: c.target.value })}
//           ></Input>
//         </div>
//         <Button type="submit" variant="primary w-100 fw-medium">
//           Register Now
//         </Button>
//       </form>
//     </div>
//   );
// };

// export default RegisForm;
