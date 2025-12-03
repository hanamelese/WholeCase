import { useEffect, useState } from "react";
import { API } from "../../utils/api";
import { useParams } from "react-router-dom";

const UserApplication = () => {
  const { id } = useParams();
  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetch(`${API}/admin/user/${id}`)
      .then((res) => res.json())
      .then(setDetails);
  }, []);

  if (!details) return <div className="p-5">Loading...</div>;

  return (
    <div className="p-5 max-w-3xl mx-auto">
      <h1 className="text-3xl mb-5">User #{id} Application</h1>

      <div className="mb-6 bg-white p-4 shadow rounded">
        <h2 className="text-xl mb-3">Form Data</h2>
        {details.forms.map((f) => (
          <div key={f.id} className="border-b p-3">
            <h3 className="font-semibold capitalize">{f.section}</h3>
            <pre className="text-sm">{JSON.stringify(f.data, null, 2)}</pre>
          </div>
        ))}
      </div>

      <div className="bg-white p-4 shadow rounded">
        <h2 className="text-xl mb-3">Documents</h2>
        {details.docs.map((d) => (
          <div key={d.id} className="mb-2">
            <span className="capitalize font-medium">{d.type}:</span> 
            <a
              className="text-blue-600 underline ml-2"
              href={`http://localhost:5000/uploads/${d.filename}`}
              target="_blank"
            >
              View File
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserApplication;
