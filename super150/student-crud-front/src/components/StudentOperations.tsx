"use client";
import { useState } from "react";
export default function StudentPage() {
  const [selectedOp, setSelectedOp] = useState("create");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
  });

  const [students, setStudents] = useState([]);

  const [rFormData, setRFormData] = useState({
    id: "",
  });

  const [uFormData, setUFormData] = useState({
    id: "",
    name: "",
    email: "",
    course: "",
  });
  const handleCreateStudent = async () => {
    const { name, email, course } = formData;
    const res = await fetch("/api/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, course }),
    });

    if (res.ok) {
      alert("Student created successfully");
    } else {
      const text = await res.text();
      console.error(text);
      alert("Failed to create student");
    }
  };

  const handleGetStudents = async () => {
    const res = await fetch("/api/read");
    const data = await res.json();
    setStudents(data);
    console.log(data);
  };
  const handleUpdateStudent = async () => {
    const res = await fetch("/api/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: uFormData.id, ...uFormData }),
    });

    if (res.ok) alert("Updated");
    else console.error(await res.text());
  };

  const handleDeleteStudent = async () => {
    const res = await fetch("/api/delete", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: rFormData.id }),
    });

    if (res.ok) alert("Deleted");
    else console.error(await res.text());
  };
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="mt-20 flex flex-col items-center gap-4 bg-gray-600 p-6 rounded-3xl">
        <select
          value={selectedOp}
          onChange={(e) => setSelectedOp(e.target.value)}
          className="text-black bg-gray-700"
        >
          <option value="create">Create Student</option>
          <option value="read">Read Student</option>
          <option value="update">Update Student</option>
          <option value="delete">Delete Student</option>
        </select>
        {selectedOp === "create" && (
          <div className="flex flex-col px-4 h-80 w-100  rounded-3xl gap-4 ">
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg shadow-sm"
              placeholder="Enter name"
              name="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg shadow-sm"
              placeholder="Enter email"
              name="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg shadow-sm"
              placeholder="Enter course"
              name="course"
              value={formData.course}
              onChange={(e) =>
                setFormData({ ...formData, course: e.target.value })
              }
            />
            <button
              className="text-body bg-neutral-primary-soft border border-default hover:bg-neutral-secondary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary-soft shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
              onClick={handleCreateStudent}
            >
              Create Student
            </button>
          </div>
        )}
        {selectedOp === "read" && (
          <div className="flex flex-col px-4 h-80 w-100  rounded-3xl gap-4 ">
            <button
              className="text-body bg-neutral-primary-soft border border-default hover:bg-neutral-secondary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary-soft shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
              onClick={handleGetStudents}
            >
              Fetch Students
            </button>
            <ul>
              {students.map((student) => (
                <li key={student.id}>
                  {student.id} - {student.name} - {student.email} -{" "}
                  {student.course}
                </li>
              ))}
            </ul>
          </div>
        )}
        {selectedOp === "update" && (
          <div className="flex flex-col px-4 h-80 w-100  rounded-3xl gap-4 ">
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg shadow-sm"
              placeholder="Enter ID"
              value={uFormData.id}
              onChange={(e) =>
                setUFormData({ ...uFormData, id: e.target.value })
              }
            />
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg shadow-sm"
              placeholder="New Name"
              value={uFormData.name}
              onChange={(e) =>
                setUFormData({ ...uFormData, name: e.target.value })
              }
            />
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg shadow-sm"
              placeholder="New Email"
              value={uFormData.email}
              onChange={(e) =>
                setUFormData({ ...uFormData, email: e.target.value })
              }
            />
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg shadow-sm"
              placeholder="New Course"
              value={uFormData.course}
              onChange={(e) =>
                setUFormData({ ...uFormData, course: e.target.value })
              }
            />
            <button
              className="text-body bg-neutral-primary-soft border border-default hover:bg-neutral-secondary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary-soft shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
              onClick={handleUpdateStudent}
            >
              Update Student
            </button>
          </div>
        )}
        {selectedOp === "delete" && (
          <div className="flex flex-col px-4 h-80 w-100  rounded-3xl gap-4 ">
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg shadow-sm"
              placeholder="Enter ID"
              value={rFormData.id}
              onChange={(e) =>
                setRFormData({ ...rFormData, id: e.target.value })
              }
            />
            <button
              className="text-body bg-neutral-primary-soft border border-default hover:bg-neutral-secondary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary-soft shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
              onClick={handleDeleteStudent}
            >
              Delete Student
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
