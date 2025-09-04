import React from "react";

const StudentList = ({ students, deleteStudent }) => {
  return (
    <ul className="">
      {students.map((student) => (
        <li key={student.id}>
          <span>
            {student.name} ({student.age} Years old)
          </span>
          <button onClick={() => deleteStudent(student.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

export default StudentList;
