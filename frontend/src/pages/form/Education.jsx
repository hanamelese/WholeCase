// import { useState } from "react";
// import axios from "axios";

// export default function Education() {
//   const [form, setForm] = useState({
//     school: "",
//     degree: "",
//     graduationYear: "",
//   });

//   const [errors, setErrors] = useState({});

//   const validate = () => {
//     const err = {};

//     if (!form.school.trim()) err.school = "School name is required";
//     if (!form.degree.trim()) err.degree = "Degree is required";
//     if (!form.graduationYear.trim()) err.graduationYear = "Graduation year is required";

//     setErrors(err);
//     return Object.keys(err).length === 0;
//   };

//   const handleSubmit = async () => {
//     if (!validate()) return;

//     await axios.post(
//       "http://localhost:5000/api/application/education",
//       form,
//       { withCredentials: true }
//     );

//     alert("Saved!");
//   };

//   return (
//     <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-xl border mt-6">
//       <h1 className="text-2xl font-semibold mb-4">Education</h1>

//       <div className="space-y-4">

//         <div>
//           <label>School</label>
//           <input
//             className="w-full border px-4 py-2 rounded mt-1"
//             value={form.school}
//             onChange={(e) => setForm({ ...form, school: e.target.value })}
//           />
//           {errors.school && <p className="text-red-600 text-sm">{errors.school}</p>}
//         </div>

//         <div>
//           <label>Degree</label>
//           <input
//             className="w-full border px-4 py-2 rounded mt-1"
//             value={form.degree}
//             onChange={(e) => setForm({ ...form, degree: e.target.value })}
//           />
//           {errors.degree && <p className="text-red-600 text-sm">{errors.degree}</p>}
//         </div>

//         <div>
//           <label>Graduation Year</label>
//           <input
//             type="number"
//             className="w-full border px-4 py-2 rounded mt-1"
//             value={form.graduationYear}
//             onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
//           />
//           {errors.graduationYear && (
//             <p className="text-red-600 text-sm">{errors.graduationYear}</p>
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

export default function Education() {
  const [form, setForm] = useState({
    school: "",
    degree: "",
    graduationYear: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};

    if (!form.school.trim()) err.school = "School name is required";
    if (!form.degree.trim()) err.degree = "Degree is required";
    if (!form.graduationYear.trim()) err.graduationYear = "Graduation year is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    await axios.post(
      "http://localhost:5000/api/application/education",
      form,
      { withCredentials: true }
    );

    alert("Saved!");
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-xl border border-gray-200 mt-6">
      <h1 className="text-2xl font-bold mb-6 text-[#D4AF37]">Education</h1>

      <div className="space-y-5">

        <div>
          <label className="font-medium text-gray-700">School</label>
          <input
            className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] mt-1 transition"
            value={form.school}
            onChange={(e) => setForm({ ...form, school: e.target.value })}
          />
          {errors.school && <p className="text-red-600 text-sm mt-1">{errors.school}</p>}
        </div>

        <div>
          <label className="font-medium text-gray-700">Degree</label>
          <input
            className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] mt-1 transition"
            value={form.degree}
            onChange={(e) => setForm({ ...form, degree: e.target.value })}
          />
          {errors.degree && <p className="text-red-600 text-sm mt-1">{errors.degree}</p>}
        </div>

        <div>
          <label className="font-medium text-gray-700">Graduation Year</label>
          <input
            type="number"
            className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] mt-1 transition"
            value={form.graduationYear}
            onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
          />
          {errors.graduationYear && (
            <p className="text-red-600 text-sm mt-1">{errors.graduationYear}</p>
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
