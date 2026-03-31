import React, { useState } from "react";
import "./Form.css";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    hobby: "",
    color:"",
    age: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/add-person", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.text();

      alert("✅ Data saved successfully!");

      console.log("Server Response:", data);

      setFormData({
        name: "",
        hobby: "",
        color: "",
        age: ""
      });

    } catch (error) {
      console.error(error);
      alert("❌ Failed to save data");
    }
  };

  return (
    <div className="container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>User Information</h2>

        <div className="input-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label>Hobby</label>
          <input
            type="text"
            name="hobby"
            placeholder="Enter your hobby"
            value={formData.hobby}
            onChange={handleChange}
            required
          />
        </div>

          <div className="input-group">
          <label>Favourite Colour</label>
          <input
            type="text"
            name="color"
            placeholder="Enter your Favourite Colour"
            value={formData.color}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label>Age</label>
          <input
            type="number"
            name="age"
            placeholder="Enter your age"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Form;