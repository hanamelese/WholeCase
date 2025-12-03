// import { useState, useContext } from "react";
// import { API } from "../../utils/api";
// import { AuthContext } from "../../context/AuthContext";

// const Login = () => {
//   const { login } = useContext(AuthContext);

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const submit = async (e) => {
//     e.preventDefault();

//     const res = await fetch(`${API}/auth/login`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password }),
//     });

//     const data = await res.json();
//     login(data.token);

//     window.location.href = "/dashboard";
//   };

//   return (
//     <div className="d-flex vh-100 justify-content-center align-items-center bg-light">
//       <div className="card shadow-lg rounded-4 w-100" style={{ maxWidth: "400px" }}>
//         <div className="card-body">
//           <h2 className="text-center mb-4 text-warning fw-bold">Login</h2>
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
//               Login
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;







import { useState, useContext } from "react";
import { API } from "../../utils/api";
import { AuthContext } from "../../context/AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    login(data.token);

    window.location.href = "/dashboard";
  };

  return (
    <div className="d-flex min-vh-100 justify-content-center align-items-center bg-light">
      <div className="card shadow-lg rounded-4 p-4" style={{ width: "360px" }}>
        <h2 className="text-center mb-4 text-warning fw-bold">Login</h2>

        <form onSubmit={submit}>
          <div className="mb-3">
            <input
              type="email"
              className="form-control form-control-lg"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control form-control-lg"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="btn btn-warning btn-lg w-100 shadow-sm">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
