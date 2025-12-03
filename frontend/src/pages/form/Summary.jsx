// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function Summary() {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/application/summary", {
//       withCredentials: true
//     }).then((res) => setData(res.data));
//   }, []);

//   if (!data) return <p className="text-center mt-10">Loading...</p>;

//   return (
//     <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl border mt-6">

//       <h1 className="text-3xl font-semibold mb-6">Application Summary</h1>

//       <div className="space-y-6">

//         <section>
//           <h2 className="text-xl font-semibold mb-2">Personal Info</h2>
//           <pre className="bg-gray-100 p-3 rounded">{JSON.stringify(data.personal, null, 2)}</pre>
//         </section>

//         <section>
//           <h2 className="text-xl font-semibold mb-2">Contact Info</h2>
//           <pre className="bg-gray-100 p-3 rounded">{JSON.stringify(data.contact, null, 2)}</pre>
//         </section>

//         <section>
//           <h2 className="text-xl font-semibold mb-2">Education</h2>
//           <pre className="bg-gray-100 p-3 rounded">{JSON.stringify(data.education, null, 2)}</pre>
//         </section>

//         <section>
//           <h2 className="text-xl font-semibold mb-2">Work Experience</h2>
//           <pre className="bg-gray-100 p-3 rounded">{JSON.stringify(data.work, null, 2)}</pre>
//         </section>

//       </div>

//     </div>
//   );
// }





import { useEffect, useState } from "react";
import axios from "axios";

export default function Summary() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/application/summary", {
      withCredentials: true
    }).then((res) => setData(res.data));
  }, []);

  if (!data) return <p className="text-gray-500 text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl border border-gray-200 mt-6">
      <h1 className="text-3xl font-bold mb-6 text-[#D4AF37]">Application Summary</h1>

      <div className="space-y-6">

        {/* Personal Info */}
        <section className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h2 className="text-xl font-semibold mb-3 text-[#D4AF37]">Personal Info</h2>
          <div className="grid grid-cols-2 gap-4 text-gray-700">
            <div>
              <p className="text-gray-500">Full Name</p>
              <p className="font-medium">{data.personal?.fullName || "—"}</p>
            </div>
            <div>
              <p className="text-gray-500">Age</p>
              <p className="font-medium">{data.personal?.age || "—"}</p>
            </div>
            <div>
              <p className="text-gray-500">Gender</p>
              <p className="font-medium">{data.personal?.gender || "—"}</p>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h2 className="text-xl font-semibold mb-3 text-[#D4AF37]">Contact Info</h2>
          <div className="grid grid-cols-2 gap-4 text-gray-700">
            <div>
              <p className="text-gray-500">Phone</p>
              <p className="font-medium">{data.contact?.phone || "—"}</p>
            </div>
            <div>
              <p className="text-gray-500">Address</p>
              <p className="font-medium">{data.contact?.address || "—"}</p>
            </div>
            <div>
              <p className="text-gray-500">City</p>
              <p className="font-medium">{data.contact?.city || "—"}</p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h2 className="text-xl font-semibold mb-3 text-[#D4AF37]">Education</h2>
          <div className="grid grid-cols-2 gap-4 text-gray-700">
            <div>
              <p className="text-gray-500">School</p>
              <p className="font-medium">{data.education?.school || "—"}</p>
            </div>
            <div>
              <p className="text-gray-500">Degree</p>
              <p className="font-medium">{data.education?.degree || "—"}</p>
            </div>
            <div>
              <p className="text-gray-500">Graduation Year</p>
              <p className="font-medium">{data.education?.graduationYear || "—"}</p>
            </div>
          </div>
        </section>

        {/* Work Experience */}
        <section className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h2 className="text-xl font-semibold mb-3 text-[#D4AF37]">Work Experience</h2>
          <div className="space-y-2 text-gray-700">
            {data.work?.length ? (
              data.work.map((job, idx) => (
                <div key={idx} className="p-2 bg-white rounded border border-gray-200">
                  <p><span className="font-medium">Company:</span> {job.company}</p>
                  <p><span className="font-medium">Role:</span> {job.role}</p>
                  <p><span className="font-medium">Duration:</span> {job.duration}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No work experience added</p>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
