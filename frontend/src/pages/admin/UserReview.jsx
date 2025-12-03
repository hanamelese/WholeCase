import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function UserReview() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/admin/user/${id}`, {
      withCredentials: true
    }).then((res) => setData(res.data));
  }, [id]);

  if (!data) return <h1 className="mt-10 text-center">Loading...</h1>;

  return (
    <div className="max-w-3xl mx-auto p-6 mt-6 bg-white shadow-lg rounded-xl border">

      <h1 className="text-3xl font-semibold mb-4">Application Review</h1>

      <pre className="bg-gray-100 p-4 rounded mb-6">
        {JSON.stringify(data, null, 2)}
      </pre>

      <div className="flex gap-4">
        <button className="bg-green-600 text-white px-6 py-2 rounded-lg">
          Approve
        </button>
        <button className="bg-red-600 text-white px-6 py-2 rounded-lg">
          Reject
        </button>
      </div>

    </div>
  );
}
