import React, { useState, useEffect } from "react";

export default function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(savedData);
  }, []);

  const handleAdd = () => {
    if (!name || !email || !phone || !course) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = { name, email, phone, course };
    const updatedStudents = [...students, newStudent];
    setStudents(updatedStudents);
    localStorage.setItem("students", JSON.stringify(updatedStudents));

    setName("");
    setEmail("");
    setPhone("");
    setCourse("");

  };

  return (
    <div className="min-h-screen bg-gray-200 flex justify-center items-start py-10">

      <div className="bg-white w-[400px] p-6 rounded-3xl shadow-xl">

        <h1 className="text-2xl font-semibold text-center mb-6">
          Student Form
        </h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded-lg p-2 mb-3"
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded-lg p-2 mb-3"
        />

        <input
          type="number"
          placeholder="Enter Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border rounded-lg p-2 mb-3"
        />

        <select
          className="w-full border rounded-lg p-2 mb-4"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="">Select Course</option>
          <option value="C++">C++</option> 
          <option value="Java">Java</option>
          <option value="React JS">React JS</option>
          <option value="Node JS">Node JS</option>
          <option value="Python">Python</option>
        </select>

        <button
          onClick={handleAdd}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-800"
        >
          Add Student
        </button>
        <h2 className="text-xl font-semibold mt-8 mb-3">Saved Students</h2>

        {students.map((s, index) => (
          <div key={index} className="border p-4 rounded-lg mb-4">
            <p><strong>Name:</strong> {s.name}</p>
            <p><strong>Email:</strong> {s.email}</p>
            <p><strong>Phone:</strong> {s.phone}</p>
            <p><strong>Course:</strong> {s.course}</p>
          </div>
        ))}

      </div>
    </div>
  );
} 