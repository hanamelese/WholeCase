// import { useState } from "react";
// import axios from "axios";

// export default function PersonalInfo() {
//   const [form, setForm] = useState({
//     fullName: "",
//     age: "",
//     gender: "",
//   });

//   const [errors, setErrors] = useState({});

//   const validate = () => {
//     const err = {};

//     if (!form.fullName.trim()) err.fullName = "Full name is required";
//     if (!form.age || form.age <= 0) err.age = "Valid age is required";
//     if (!form.gender) err.gender = "Gender is required";

//     setErrors(err);
//     return Object.keys(err).length === 0;
//   };

//   const handleSubmit = async () => {
//     if (!validate()) return;

//     await axios.post(
//       "http://localhost:5000/api/application/personal",
//       form,
//       { withCredentials: true }
//     );
//     alert("Saved!");
//   };

//   return (
//     <div className="max-w-lg mx-auto p-6 bg-white shadow-md rounded-xl border">
//       <h1 className="text-2xl font-semibold mb-4">Personal Information</h1>

//       <div className="space-y-4">

//         <div>
//           <label className="font-medium">Full Name</label>
//           <input
//             className="w-full border px-4 py-2 rounded-lg mt-1"
//             value={form.fullName}
//             onChange={(e) => setForm({ ...form, fullName: e.target.value })}
//           />
//           {errors.fullName && (
//             <p className="text-red-600 text-sm">{errors.fullName}</p>
//           )}
//         </div>

//         <div>
//           <label className="font-medium">Age</label>
//           <input
//             type="number"
//             className="w-full border px-4 py-2 rounded-lg mt-1"
//             value={form.age}
//             onChange={(e) => setForm({ ...form, age: e.target.value })}
//           />
//           {errors.age && (
//             <p className="text-red-600 text-sm">{errors.age}</p>
//           )}
//         </div>

//         <div>
//           <label className="font-medium">Gender</label>
//           <select
//             className="w-full border px-4 py-2 rounded-lg mt-1"
//             value={form.gender}
//             onChange={(e) => setForm({ ...form, gender: e.target.value })}
//           >
//             <option value="">Select gender</option>
//             <option>Male</option>
//             <option>Female</option>
//           </select>
//           {errors.gender && (
//             <p className="text-red-600 text-sm">{errors.gender}</p>
//           )}
//         </div>

//         <button
//           onClick={handleSubmit}
//           className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
//         >
//           Save & Continue
//         </button>
//       </div>
//     </div>
//   );
// }






import { useState } from "react";
import axios from "axios";

export default function PersonalInfo() {
  const [form, setForm] = useState({
    fullName: "",
    age: "",
    gender: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};

    if (!form.fullName.trim()) err.fullName = "Full name is required";
    if (!form.age || form.age <= 0) err.age = "Valid age is required";
    if (!form.gender) err.gender = "Gender is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    await axios.post(
      "http://localhost:5000/api/application/personal",
      form,
      { withCredentials: true }
    );
    alert("Saved!");
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-xl border border-gray-200 mt-6">
      <h1 className="text-2xl font-bold mb-6 text-[#D4AF37]">Personal Information</h1>

      <div className="space-y-5">

        <div>
          <label className="font-medium text-gray-700">Full Name</label>
          <input
            className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] mt-1 transition"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          />
          {errors.fullName && (
            <p className="text-red-600 text-sm mt-1">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label className="font-medium text-gray-700">Age</label>
          <input
            type="number"
            className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] mt-1 transition"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />
          {errors.age && (
            <p className="text-red-600 text-sm mt-1">{errors.age}</p>
          )}
        </div>

        <div>
          <label className="font-medium text-gray-700">Gender</label>
          <select
            className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] mt-1 transition"
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
          >
            <option value="">Select gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          {errors.gender && (
            <p className="text-red-600 text-sm mt-1">{errors.gender}</p>
          )}
        </div>

        <button
          onClick={handleSubmit}
          className="w-full mt-4 py-3 bg-[#D4AF37] text-white rounded-lg font-medium hover:bg-[#bea032] transition"
        >
          Save & Continue
        </button>
      </div>
    </div>
  );
}
