import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/users", {
      withCredentials: true
    }).then((res) => setUsers(res.data));
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6 mt-6 bg-white shadow-lg rounded-xl border">

      <h1 className="text-3xl font-semibold mb-6">Users</h1>

      <ul className="space-y-3">
        {users.map((u) => (
          <li key={u.id} className="p-4 border rounded-lg flex justify-between">
            <span>{u.email}</span>
            <Link
              to={`/admin/user/${u.id}`}
              className="text-blue-600 hover:underline"
            >
              View Application
            </Link>
          </li>
        ))}
      </ul>

    </div>
  );
}
