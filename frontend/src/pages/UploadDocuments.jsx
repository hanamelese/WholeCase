// import { useState } from "react";
// import { API, authHeader } from "../utils/api";

// const UploadDocuments = () => {
//   const [file, setFile] = useState(null);
//   const [type, setType] = useState("id");

//   const upload = async () => {
//     const form = new FormData();
//     form.append("file", file);
//     form.append("type", type);

//     await fetch(`${API}/application/upload`, {
//       method: "POST",
//       headers: authHeader(),
//       body: form,
//     });

//     alert("Uploaded");
//   };

//   return (
//     <div className="p-5">
//       <h1 className="text-xl mb-4">Upload Documents</h1>

//       <select className="border p-2 mb-3" onChange={(e)=>setType(e.target.value)}>
//         <option value="id">ID</option>
//         <option value="photo">Photo</option>
//         <option value="certificate">Certificate</option>
//       </select>

//       <input type="file" className="mb-3" onChange={(e)=>setFile(e.target.files[0])} />

//       <button className="bg-blue-600 text-white p-2 px-4" onClick={upload}>
//         Upload
//       </button>
//     </div>
//   );
// };

// export default UploadDocuments;









import { useState } from "react";
import { API, authHeader } from "../utils/api";

const UploadDocuments = () => {
  const [file, setFile] = useState(null);
  const [type, setType] = useState("id");

  const upload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    const form = new FormData();
    form.append("file", file);
    form.append("type", type);

    await fetch(`${API}/application/upload`, {
      method: "POST",
      headers: authHeader(),
      body: form,
    });

    alert(`${type} uploaded!`);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-xl border border-gray-200 mt-6">
      <h1 className="text-2xl font-bold mb-6 text-[#D4AF37]">Upload Documents</h1>

      <div className="space-y-4">

        <div>
          <label className="block font-medium text-gray-700 mb-1">Document Type</label>
          <select
            className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] transition"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="id">ID</option>
            <option value="photo">Photo</option>
            <option value="certificate">Certificate</option>
          </select>
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-1">Choose File</label>
          <input
            type="file"
            className="w-full p-2 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] transition"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>

        <button
          className="w-full mt-3 py-3 bg-[#D4AF37] text-white rounded-lg font-medium hover:bg-[#bea032] transition"
          onClick={upload}
        >
          Upload
        </button>

      </div>
    </div>
  );
};

export default UploadDocuments;
