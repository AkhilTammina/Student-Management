
import { useEffect, useState } from "react";
import {
  getStudents,
  deleteStudent,
} from "../services/studentService.js";

import AddStudent from "./AddStudent";
import EditStudent from "./EditStudent";

function StudentDashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const fetchStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
      setError("");
    } catch (error) {
      setError("Unable to load students. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await deleteStudent(id);
      fetchStudents();
    } catch (error) {
      alert("Failed to delete student.");
    }
  };

  // Edit student
  const handleEdit = (student) => {
    setSelectedStudent(student);
  };

  // After updating student
  const handleStudentUpdated = async () => {
    setSelectedStudent(null);
    await fetchStudents();
  };

  return (
    <div>
      <h1>Student Management Dashboard</h1>

      <AddStudent onStudentAdded={fetchStudents} />

      {selectedStudent && (
        <EditStudent
          student={selectedStudent}
          onStudentUpdated={handleStudentUpdated}
          onCancel={() => setSelectedStudent(null)}
        />
      )}

      <h3>Total Students: {students.length}</h3>

      {loading ? (
        <p>Loading students...</p>
      ) : error ? (
        <p>{error}</p>
      ) : students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.age}</td>
                <td>{student.course}</td>

                <td>
                  <button onClick={() => handleEdit(student)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(student._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentDashboard;
