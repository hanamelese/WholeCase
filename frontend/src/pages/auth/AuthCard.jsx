// import { useState } from "react";
// import { useAuth } from "../../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// const AuthCard = () => {
//   const { login, signup } = useAuth();
//   const navigate = useNavigate();

//   const [mode, setMode] = useState("login"); // login | signup
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const submitLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const user = await login(email, password);

//       // Navigate based on role
//       if (user.role === "admin") navigate("/admindashboard");
//       else navigate("/dashboard");
//     } catch (err) {
//       alert(err.response?.data?.message || "Login failed");
//     }
//   };

//   const submitSignup = async (e) => {
//     e.preventDefault();
//     try {
//       const user = await signup(email, password);

//       // New users go to user dashboard by default
//       navigate("/dashboard");
//     } catch (err) {
//       alert(err.response?.data?.message || "Signup failed");
//     }
//   };

//   return (
//     <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
//       <div className="auth-wrapper" style={{ width: "380px", perspective: "1000px" }}>
//         <div
//           className={`auth-card position-relative ${mode === "signup" ? "flip" : ""}`}
//           style={{
//             width: "100%",
//             height: "460px",
//             transition: "transform 0.7s",
//             transformStyle: "preserve-3d",
//           }}
//         >
//           {/* -------------------- LOGIN SIDE -------------------- */}
//           <div
//             className="card p-4 shadow-lg rounded-4 position-absolute w-100 h-100"
//             style={{
//               backfaceVisibility: "hidden",
//               border: "none",
//             }}
//           >
//             <h3 className="fw-bold text-dark mb-4">Welcome Back</h3>

//             <form onSubmit={submitLogin}>
//               <div className="mb-3">
//                 <input
//                   type="email"
//                   placeholder="Email"
//                   className="form-control border-0 bg-light py-2"
//                   onChange={(e) => setEmail(e.target.value)}
//                 />
//               </div>

//               <div className="mb-4">
//                 <input
//                   type="password"
//                   placeholder="Password"
//                   className="form-control border-0 bg-light py-2"
//                   onChange={(e) => setPassword(e.target.value)}
//                 />
//               </div>

//               <button type="submit" className="btn btn-warning w-100 py-2 fw-semibold">
//                 Login
//               </button>

//               <p className="mt-3 text-center text-secondary">
//                 Don't have an account?{" "}
//                 <span
//                   className="text-warning fw-semibold"
//                   role="button"
//                   onClick={() => setMode("signup")}
//                 >
//                   Sign up
//                 </span>
//               </p>
//             </form>
//           </div>

//           {/* -------------------- SIGNUP SIDE -------------------- */}
//           <div
//             className="card p-4 shadow-lg rounded-4 position-absolute w-100 h-100"
//             style={{
//               backfaceVisibility: "hidden",
//               transform: "rotateY(180deg)",
//               border: "none",
//             }}
//           >
//             <h3 className="fw-bold text-dark mb-4">Create Account</h3>

//             <form onSubmit={submitSignup}>
//               <div className="mb-3">
//                 <input
//                   type="email"
//                   placeholder="Email"
//                   className="form-control border-0 bg-light py-2"
//                   onChange={(e) => setEmail(e.target.value)}
//                 />
//               </div>

//               <div className="mb-4">
//                 <input
//                   type="password"
//                   placeholder="Password"
//                   className="form-control border-0 bg-light py-2"
//                   onChange={(e) => setPassword(e.target.value)}
//                 />
//               </div>

//               <button type="submit" className="btn btn-warning w-100 py-2 fw-semibold">
//                 Sign Up
//               </button>

//               <p className="mt-3 text-center text-secondary">
//                 Already have an account?{" "}
//                 <span
//                   className="text-warning fw-semibold"
//                   role="button"
//                   onClick={() => setMode("login")}
//                 >
//                   Login
//                 </span>
//               </p>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AuthCard;






import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AuthCard = () => {
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); // login | signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, password);

      if (user.role === "admin") navigate("/admindashboard");
      else navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  const submitSignup = async (e) => {
    e.preventDefault();
    try {
      await signup(email, password);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="auth-container auth-wrapper">
        <div className={`auth-card position-relative ${mode === "signup" ? "flip" : ""}`}>
          
          {/* ---------- LOGIN SIDE ---------- */}
          <div className="card auth-side p-4 rounded-4 card-xl-shadow position-absolute w-100 h-100">
            <h3 className="fw-bold text-dark mb-4">Welcome Back</h3>

            <form onSubmit={submitLogin}>
              <div className="mb-3">
                <input
                  type="email"
                  className="form-control form-control-lg bg-light border-0"
                  placeholder="Email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <input
                  type="password"
                  className="form-control form-control-lg bg-light border-0"
                  placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button className="btn btn-warning btn-lg w-100 fw-semibold">Login</button>

              <p className="text-center mt-3 text-muted">
                Don't have an account?
                <span
                  className="text-warning fw-bold ms-1"
                  role="button"
                  onClick={() => setMode("signup")}
                >
                  Sign up
                </span>
              </p>
            </form>
          </div>

          {/* ---------- SIGNUP SIDE ---------- */}
          <div className="card auth-side auth-back p-4 rounded-4 card-xl-shadow position-absolute w-100 h-100">
            <h3 className="fw-bold text-dark mb-4">Create Account</h3>

            <form onSubmit={submitSignup}>
              <div className="mb-3">
                <input
                  type="email"
                  className="form-control form-control-lg bg-light border-0"
                  placeholder="Email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <input
                  type="password"
                  className="form-control form-control-lg bg-light border-0"
                  placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button className="btn btn-warning btn-lg w-100 fw-semibold">Sign Up</button>

              <p className="text-center mt-3 text-muted">
                Already have an account?
                <span
                  className="text-warning fw-bold ms-1"
                  role="button"
                  onClick={() => setMode("login")}
                >
                  Login
                </span>
              </p>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AuthCard;
