// import { useState } from "react";
// import axios from "axios";

// export default function Documents() {
//   const [files, setFiles] = useState({
//     id: null,
//     photo: null,
//     certificate: null,
//   });

//   const handleUpload = async (type, file) => {
//     const formData = new FormData();
//     formData.append("file", file);

//     await axios.post(
//       `http://localhost:5000/api/upload/${type}`,
//       formData,
//       { withCredentials: true }
//     );

//     alert(`${type} uploaded!`);
//   };

//   return (
//     <div className="max-w-lg mx-auto mt-6 bg-white p-6 shadow-lg rounded-xl border">

//       <h1 className="text-2xl font-semibold mb-4">Document Upload</h1>

//       <div className="space-y-4">

//         {["id", "photo", "certificate"].map((type) => (
//           <div key={type}>
//             <label className="font-medium capitalize">{type} Upload</label>
//             <input
//               type="file"
//               className="w-full mt-1"
//               onChange={(e) =>
//                 handleUpload(type, e.target.files[0])
//               }
//             />
//           </div>
//         ))}

//       </div>

//     </div>
//   );
// }





import { useState } from "react";
import axios from "axios";

export default function Documents() {
  const [files, setFiles] = useState({
    id: null,
    photo: null,
    certificate: null,
  });

  const handleUpload = async (type, file) => {
    const formData = new FormData();
    formData.append("file", file);

    await axios.post(
      `http://localhost:5000/api/upload/${type}`,
      formData,
      { withCredentials: true }
    );

    alert(`${type} uploaded!`);
  };

  return (
    <div className="max-w-lg mx-auto mt-6 bg-white p-6 shadow-lg rounded-xl border border-gray-200">
      <h1 className="text-2xl font-bold mb-6 text-[#D4AF37]">Document Upload</h1>

      <div className="space-y-5">
        {["id", "photo", "certificate"].map((type) => (
          <div key={type}>
            <label className="font-medium text-gray-700 capitalize">{type} Upload</label>
            <input
              type="file"
              className="w-full mt-2 p-2 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] transition cursor-pointer"
              onChange={(e) => handleUpload(type, e.target.files[0])}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
