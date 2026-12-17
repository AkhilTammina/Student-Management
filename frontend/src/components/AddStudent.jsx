
import { useState } from "react";
import { addStudent } from "../services/studentService.js";

function AddStudent({ onStudentAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addStudent({
        ...formData,
        age: Number(formData.age),
      });

      setMessage("Student added successfully!");

      setFormData({
        name: "",
        email: "",
        age: "",
        course: "",
      });

      onStudentAdded();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to add student."
      );
    }
  };

  return (
    <div>
      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          name="age"
          type="number"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          required
          min="1"
        />

        <input
          name="course"
          placeholder="Course"
          value={formData.course}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Student</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default AddStudent;
