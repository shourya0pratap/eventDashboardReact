import React, { useContext, useState } from "react";
import { DashboardContext } from "../context/DashboardContext";

const InputForm = () => {
  const [formData, updateFormData] = useState({
    eventName: "",
    eventDate: "",
    eventCat: "",
    eventDesc: "",
  });

  const { dashboardData, setDashboardData } = useContext(DashboardContext);

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setDashboardData((prev) => [...prev, formData]);
    updateFormData({
      eventName: "",
      eventDate: "",
      eventCat: "",
      eventDesc: "",
    });
  };

  return (
    <div className="p-0.5 rounded-2xl bg-linear-to-br from-cyan-500 via-purple-500 to-pink-500 shadow-[0_0_20px_rgba(192,38,211,0.5)]">
      <form
        onSubmit={handleSubmit}
        className="bg-black/90 backdrop-blur-xl w-full p-8 rounded-[14px] flex flex-col gap-5 border border-white/10"
      >
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-pink-500 uppercase tracking-tighter italic font-['Orbitron']">
          // System_Init
        </h2>

        {["eventName", "eventDate"].map((field) => (
          <div key={field} className="flex flex-col gap-1">
            <label className="text-cyan-400 text-xs uppercase tracking-widest font-bold">
              {field.replace("event", "")}
            </label>
            <input
              name={field}
              type={field === "eventDate" ? "date" : "text"}
              className="bg-transparent border-b-2 border-cyan-900/50 focus:border-pink-500 text-white p-2 outline-none transition-all placeholder:text-gray-700"
              value={formData[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}

        <div className="flex flex-col gap-1">
          <label className="text-cyan-400 text-xs uppercase tracking-widest font-bold">
            Category
          </label>
          <select
            name="eventCat"
            className="bg-gray-900 border border-cyan-900 text-white rounded p-2 focus:ring-1 focus:ring-pink-500 outline-none"
            value={formData.eventCat}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select Sector
            </option>
            <option value="Conference">Conference</option>
            <option value="Workshop">Workshop</option>
            <option value="Social">Social</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-cyan-400 text-xs uppercase tracking-widest font-bold">
            Log_Description
          </label>
          <textarea
            name="eventDesc"
            rows="3"
            className="bg-cyan-950/20 border border-cyan-900 text-white rounded p-3 focus:border-pink-500 outline-none resize-none"
            value={formData.eventDesc}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="relative group overflow-hidden bg-transparent border-2 border-pink-500 text-pink-500 font-bold py-3 px-6 uppercase tracking-tighter hover:text-black transition-colors duration-300"
        >
          <span className="relative z-10">Upload Data</span>
          <div className="absolute inset-0 bg-pink-500 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
      </form>
    </div>
  );
};

export default InputForm;
