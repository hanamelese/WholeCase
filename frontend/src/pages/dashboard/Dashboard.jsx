import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const [status, setStatus] = useState(null);
  const [files, setFiles] = useState([]);

  // Get token from localStorage
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    // Fetch user application status
    axios
      .get("http://localhost:5000/api/application/status", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setStatus(res.data))
      .catch(() => {});

    // Fetch uploaded documents
    axios
      .get("http://localhost:5000/api/documents", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setFiles(res.data))
      .catch(() => {});
  }, [token]);

  return (
    <div className="container my-6">
      <h1 className="text-3xl font-semibold text-gray-800 mb-6">
        Welcome, {user?.email}
      </h1>

      <div className="row g-4">
        {/* Progress card */}
        <div className="col-md-6">
          <div className="card shadow-sm p-4 border rounded">
            <h2 className="h5 mb-3">Progress</h2>
            <p className="text-muted mb-4">
              {status?.completedSections?.length || 0} / 5 sections completed
            </p>
            <Link to="/form/personal" className="btn btn-primary w-100">
              Continue Application
            </Link>
          </div>
        </div>

        {/* Uploaded files */}
        <div className="col-md-6">
          <div className="card shadow-sm p-4 border rounded">
            <h2 className="h5 mb-3">Uploaded Files</h2>
            {files.length === 0 ? (
              <p className="text-muted">No files uploaded yet.</p>
            ) : (
              <ul className="list-group list-group-flush">
                {files.map((file) => (
                  <li key={file.id} className="list-group-item">
                    {file.type} — {file.filename}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
