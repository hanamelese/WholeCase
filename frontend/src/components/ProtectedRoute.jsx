// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import { Navigate } from "react-router-dom";

// const ProtectedRoute = ({ children }) => {
//   const { token } = useContext(AuthContext);
//   if (!token) return <Navigate to="/login" />;

//   return children;
// };

// export default ProtectedRoute;



import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { token } = useContext(AuthContext);

  if (!token) return <Navigate to="/auth" />; // <-- fixed path

  return children;
};

export default ProtectedRoute;
