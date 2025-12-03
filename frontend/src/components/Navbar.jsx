import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi"; // Feather Icons for back arrow

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const goBack = () => {
    navigate(-1); // Go one step back
  };

  return (
    <div className="w-full bg-blue-600 text-white px-6 py-4 flex items-center justify-between shadow-md">
      
      <div className="flex items-center gap-4">
        {/* Back button */}
        <button
          onClick={goBack}
          className="flex items-center gap-1 hover:text-gray-200 duration-200"
        >
          <FiArrowLeft size={20} /> Back
        </button>

        <Link to="/" className="text-xl font-semibold tracking-wide">
          Application System
        </Link>
      </div>

      <div className="flex items-center gap-6">
        {user && (
          <>
            <Link to="/dashboard" className="hover:underline">
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 duration-200"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}






// import { useAuth } from "../context/AuthContext";
// import { Link, useNavigate } from "react-router-dom";

// export default function Navbar() {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4 py-3 shadow-sm">
//       <Link to="/" className="navbar-brand fs-4 fw-semibold">
//         Application System
//       </Link>

//       <div className="collapse navbar-collapse justify-content-end">
//         {user && (
//           <ul className="navbar-nav d-flex align-items-center gap-3">
//             <li className="nav-item">
//               <Link to="/dashboard" className="nav-link text-white">
//                 Dashboard
//               </Link>
//             </li>

//             <li className="nav-item">
//               <button
//                 onClick={handleLogout}
//                 className="btn btn-light text-primary fw-medium px-3 py-2"
//               >
//                 Logout
//               </button>
//             </li>
//           </ul>
//         )}
//       </div>
//     </nav>
//   );
// }
