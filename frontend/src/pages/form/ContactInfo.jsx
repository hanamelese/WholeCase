// import { useState } from "react";
// import axios from "axios";

// export default function ContactInfo() {
//   const [form, setForm] = useState({
//     phone: "",
//     address: "",
//     city: "",
//   });

//   const [errors, setErrors] = useState({});

//   const validate = () => {
//     const err = {};

//     if (!form.phone.trim()) err.phone = "Phone number is required";
//     if (!form.address.trim()) err.address = "Address is required";
//     if (!form.city.trim()) err.city = "City is required";

//     setErrors(err);
//     return Object.keys(err).length === 0;
//   };

//   const handleSubmit = async () => {
//     if (!validate()) return;

//     await axios.post(
//       "http://localhost:5000/api/application/contact",
//       form,
//       { withCredentials: true }
//     );

//     alert("Saved!");
//   };

//   return (
//     <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-xl border mt-6">
//       <h1 className="text-2xl font-semibold mb-4 text-gray-800">
//         Contact Information
//       </h1>

//       <div className="space-y-4">

//         <div>
//           <label className="font-medium">Phone</label>
//           <input
//             className="w-full border px-4 py-2 rounded-lg mt-1"
//             value={form.phone}
//             onChange={(e) => setForm({ ...form, phone: e.target.value })}
//           />
//           {errors.phone && <p className="text-red-600 text-sm">{errors.phone}</p>}
//         </div>

//         <div>
//           <label className="font-medium">Address</label>
//           <input
//             className="w-full border px-4 py-2 rounded-lg mt-1"
//             value={form.address}
//             onChange={(e) => setForm({ ...form, address: e.target.value })}
//           />
//           {errors.address && <p className="text-red-600 text-sm">{errors.address}</p>}
//         </div>

//         <div>
//           <label className="font-medium">City</label>
//           <input
//             className="w-full border px-4 py-2 rounded-lg mt-1"
//             value={form.city}
//             onChange={(e) => setForm({ ...form, city: e.target.value })}
//           />
//           {errors.city && <p className="text-red-600 text-sm">{errors.city}</p>}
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

export default function ContactInfo() {
  const [form, setForm] = useState({
    phone: "",
    address: "",
    city: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};

    if (!form.phone.trim()) err.phone = "Phone number is required";
    if (!form.address.trim()) err.address = "Address is required";
    if (!form.city.trim()) err.city = "City is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    await axios.post(
      "http://localhost:5000/api/application/contact",
      form,
      { withCredentials: true }
    );

    alert("Saved!");
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-xl border border-gray-200 mt-6">
      <h1 className="text-2xl font-bold mb-6 text-[#D4AF37]">
        Contact Information
      </h1>

      <div className="space-y-5">

        <div>
          <label className="font-medium text-gray-700">Phone</label>
          <input
            className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] mt-1 transition"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label className="font-medium text-gray-700">Address</label>
          <input
            className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] mt-1 transition"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
          {errors.address && <p className="text-red-600 text-sm mt-1">{errors.address}</p>}
        </div>

        <div>
          <label className="font-medium text-gray-700">City</label>
          <input
            className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] mt-1 transition"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
          />
          {errors.city && <p className="text-red-600 text-sm mt-1">{errors.city}</p>}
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
