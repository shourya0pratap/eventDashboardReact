import React, { useState } from "react";

const InputForm = () => {
  const [formData, updateFormData] = useState({
    eventName: "",
    eventDate: "",
    eventCat: "",
    eventDesc: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <>
      <form>
        <label htmlFor="name">Event Name:</label>
        <input
          id="name"
          type="text"
          name="eventName"
          value={formData.eventName}
          onChange={handleChange}
        />
        <label htmlFor="date">Event Date:</label>
        <input
          id="date"
          type="date"
          name="eventDate"
          value={formData.eventDate}
          onChange={handleChange}
        />
        <label htmlFor="cat">Event Category:</label>
        <select
          id="cat"
          name="eventCat"
          value={formData.eventCat}
          onChange={handleChange}
        >
          <option value="" disabled>
            Select a category
          </option>
          <option value="Conference">Conference</option>
          <option value="Workshop">Workshop</option>
          <option value="Social">Social</option>
        </select>
        <label htmlFor="desc">Event Description:</label>
        <textarea
          id="desc"
          name="eventDesc"
          value={formData.eventDesc}
          placeholder="Enter Event Description"
          onChange={handleChange}
          style={{ resize: "none" }}
        ></textarea>
      </form>
    </>
  );
};

export default InputForm;
