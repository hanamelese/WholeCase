

import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const API_BASE = "http://localhost:5000/api/auth";

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios
        .get(`${API_BASE}/me`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setUser(res.data))
        .catch(() => {
          localStorage.removeItem("token");
          setUser(null);
        });
    }
  }, []);

  // Login
  const login = async (email, password) => {
    try {
      const res = await axios.post(`${API_BASE}/login`, { email, password });
      const { token, user: userData } = res.data;

      localStorage.setItem("token", token);
      setUser(userData);
      return userData;
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      throw err;
    }
  };

  // Signup
  const signup = async (email, password) => {
    try {
      await axios.post(`${API_BASE}/register`, { email, password });
      const userData = await login(email, password);
      return userData;
    } catch (err) {
      console.error("Signup error:", err.response?.data || err.message);
      throw err;
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);




// import { createContext, useContext, useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// // ✅ Create AuthContext
// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const API_BASE = "http://localhost:5000/api/auth";

//   // On mount: check if token exists and fetch user info
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       axios
//         .get(`${API_BASE}/me`, {
//           headers: { Authorization: `Bearer ${token}` },
//         })
//         .then((res) => {
//           setUser(res.data);
//           // Redirect based on role
//           if (res.data.role === "admin") navigate("/admin/dashboard");
//           else navigate("/dashboard");
//         })
//         .catch(() => {
//           localStorage.removeItem("token");
//           setUser(null);
//         });
//     }
//   }, []);

//   // Login
//   const login = async (email, password) => {
//     try {
//       const res = await axios.post(`${API_BASE}/login`, { email, password });
//       const { token, user: userData } = res.data;

//       localStorage.setItem("token", token);
//       setUser(userData);

//       // Redirect based on role
//       if (userData.role === "admin") navigate("/admin/dashboard");
//       else navigate("/dashboard");

//       return userData;
//     } catch (err) {
//       console.error("Login error:", err.response?.data || err.message);
//       throw err;
//     }
//   };

//   // Signup (auto-login after signup)
//   const signup = async (email, password) => {
//     try {
//       await axios.post(`${API_BASE}/register`, { email, password });
//       const userData = await login(email, password); // auto-login
//       return userData;
//     } catch (err) {
//       console.error("Signup error:", err.response?.data || err.message);
//       throw err;
//     }
//   };

//   // Logout
//   const logout = () => {
//     localStorage.removeItem("token");
//     setUser(null);
//     navigate("/auth");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, signup, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // ✅ Custom hook
// export const useAuth = () => useContext(AuthContext);
