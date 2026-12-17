
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/students",
});

// Get all students
export const getStudents = async () => {
  const response = await API.get("/");
  return response.data;
};

// Add a student
export const addStudent = async (studentData) => {
  const response = await API.post("/", studentData);
  return response.data;
};

// Get one student
export const getStudentById = async (id) => {
  const response = await API.get(`/${id}`);
  return response.data;
};

// Update a student
export const updateStudent = async (id, studentData) => {
  const response = await API.put(`/${id}`, studentData);
  return response.data;
};

// Delete a student
export const deleteStudent = async (id) => {
  const response = await API.delete(`/${id}`);
  return response.data;
};
