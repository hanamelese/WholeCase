import { useState } from "react";
import axios from "axios";

export default function WorkExperience() {
  const [form, setForm] = useState({
    company: "",
    position: "",
    years: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};

    if (!form.company.trim()) err.company = "Company name is required";
    if (!form.position.trim()) err.position = "Position is required";
    if (!form.years.trim()) err.years = "Years of experience is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    await axios.post(
      "http://localhost:5000/api/application/work",
      form,
      { withCredentials: true }
    );

    alert("Saved!");
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-xl border mt-6">
      <h1 className="text-2xl font-semibold mb-4">Work Experience</h1>

      <div className="space-y-4">

        <div>
          <label>Company</label>
          <input
            className="w-full border px-4 py-2 rounded mt-1"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
          />
          {errors.company && <p className="text-red-600 text-sm">{errors.company}</p>}
        </div>

        <div>
          <label>Position</label>
          <input
            className="w-full border px-4 py-2 rounded mt-1"
            value={form.position}
            onChange={(e) => setForm({ ...form, position: e.target.value })}
          />
          {errors.position && <p className="text-red-600 text-sm">{errors.position}</p>}
        </div>

        <div>
          <label>Years of Experience</label>
          <input
            type="number"
            className="w-full border px-4 py-2 rounded mt-1"
            value={form.years}
            onChange={(e) => setForm({ ...form, years: e.target.value })}
          />
          {errors.years && <p className="text-red-600 text-sm">{errors.years}</p>}
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Save & Continue
        </button>

      </div>
    </div>
  );
}
