
import { useState } from "react";
import { updateStudent } from "../services/studentService.js";

function EditStudent({ student, onStudentUpdated, onCancel }) {
  const [formData, setFormData] = useState({
    name: student.name,
    email: student.email,
    age: student.age,
    course: student.course,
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
      await updateStudent(student._id, {
        ...formData,
        age: Number(formData.age),
      });

      setMessage("Student updated successfully!");
      onStudentUpdated();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to update student."
      );
    }
  };

  return (
    <div>
      <h2>Edit Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          required
        />

        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />

        <input
          name="age"
          type="number"
          value={formData.age}
          onChange={handleChange}
          placeholder="Age"
          min="1"
          required
        />

        <input
          name="course"
          value={formData.course}
          onChange={handleChange}
          placeholder="Course"
          required
        />

        <button type="submit">Update Student</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default EditStudent;
