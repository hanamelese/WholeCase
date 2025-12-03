import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      await axios.post("http://localhost:5000/api/admin/login", form, {
        withCredentials: true
      });
      navigate("/admin/users");
    } catch {
      setError("Invalid admin credentials");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-6 shadow-lg rounded-xl border">

      <h1 className="text-2xl font-semibold mb-4">Admin Login</h1>

      <div className="space-y-4">
        <input
          placeholder="Email"
          className="w-full border px-4 py-2 rounded-lg"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border px-4 py-2 rounded-lg"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {error && <p className="text-red-600">{error}</p>}

        <button
          onClick={login}
          className="w-full bg-blue-600 text-white py-2 rounded-lg"
        >
          Login
        </button>
      </div>

    </div>
  );
}
