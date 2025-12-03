// import { useState } from "react";
// import { API } from "../../utils/api";

// const Signup = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const submit = async (e) => {
//     e.preventDefault();

//     await fetch(`${API}/auth/register`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password }),
//     });

//     alert("Account created!");
//   };

//   return (
//     <div className="d-flex vh-100 justify-content-center align-items-center bg-light">
//       <div className="card shadow-lg rounded-4 w-100" style={{ maxWidth: "400px" }}>
//         <div className="card-body">
//           <h2 className="text-center mb-4 text-warning fw-bold">Create Account</h2>
//           <form onSubmit={submit}>
//             <div className="mb-3">
//               <input
//                 type="email"
//                 className="form-control form-control-lg"
//                 placeholder="Email"
//                 onChange={(e) => setEmail(e.target.value)}
//               />
//             </div>
//             <div className="mb-3">
//               <input
//                 type="password"
//                 className="form-control form-control-lg"
//                 placeholder="Password"
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//             </div>
//             <button
//               type="submit"
//               className="btn btn-warning btn-lg w-100 shadow-sm"
//               data-bs-toggle="button"
//             >
//               Sign Up
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;





import React, { useState } from "react";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import api from "../../api";

export default function Signup({ onSigned }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();

    if (password !== confirm) {
      setMsg("Passwords do not match");
      return;
    }

    try {
      // 1. Signup
      await api.request("/auth/signup", "POST", { email, password });

      // 2. Login immediately after signup
      const loginRes = await api.request("/auth/login", "POST", { email, password });

      // 3. Update parent state
      onSigned && onSigned(loginRes.token, loginRes.user);

      // 4. Redirect based on role
      if (loginRes.user.role === "admin") navigate("/admin");
      else navigate("/dashboard");
    } catch (err) {
      setMsg(err.error || "Server error");
    }
  }

  return (
    <div className="max-w-sm mx-auto bg-white p-6 rounded-xl shadow-md">
      <form onSubmit={submit} className="space-y-4">
        <h2 className="text-xl font-semibold text-center text-[#D4AF37]">Create Account</h2>

        <input
          type="email"
          className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] transition"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] transition pr-10"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div
            className="absolute right-3 top-3 cursor-pointer text-gray-600"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <AiFillEyeInvisible size={20} /> : <AiFillEye size={20} />}
          </div>
        </div>

        <div className="relative">
          <input
            type={showConfirm ? "text" : "password"}
            className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] transition pr-10"
            placeholder="Confirm Password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
          <div
            className="absolute right-3 top-3 cursor-pointer text-gray-600"
            onClick={() => setShowConfirm(!showConfirm)}
          >
            {showConfirm ? <AiFillEyeInvisible size={20} /> : <AiFillEye size={20} />}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-[#D4AF37] text-white rounded-lg font-medium hover:bg-[#c29c30] transition"
        >
          Sign Up
        </button>

        {msg && <p className="text-center text-red-500">{msg}</p>}
      </form>
    </div>
  );
}

