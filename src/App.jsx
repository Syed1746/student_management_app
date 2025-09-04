import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "john", age: 20 },
    { id: 2, name: "ganesh", age: 23 },
  ]);
  const addStudent = (student) => {
    setStudents([...students, { id: Date.now(), ...student }]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div className="">
      <h1>Student Management app</h1>
      <StudentForm addStudent={addStudent} />
      <StudentList deleteStudent={deleteStudent} students={students} />
    </div>
  );
}

export default App;
