import React from "react";

function Fail() {
  return <span style={{ color: "red" }}>❌ Fail</span>;
}

function Pass() {
  return <span style={{ color: "green" }}>✅ Pass</span>;
}

function App() {
  const students = [
    { id: 1, name: "Ali", marks: 95 },
    { id: 2, name: "Ahmed", marks: 82 },
    { id: 3, name: "Sara", marks: 76 },
    { id: 4, name: "Ayesha", marks: 68 },
    { id: 5, name: "Zain", marks: 55 },
    { id: 6, name: "Usman", marks: 40 },
  ];

  const getGrade = (marks) => {
    if (marks >= 90) return "A";
    else if (marks >= 80) return "B";
    else if (marks >= 70) return "C";
    else if (marks >= 60) return "D";
    else if (marks >= 50) return "E";
    else return "F";
  };

  return (
    <div>
      <h1>Student Results</h1>

      {students.map((student) => (
        <div key={student.id}>
          <h3>Name: {student.name}</h3>
          <p>Marks: {student.marks}</p>
          <p>Grade: {getGrade(student.marks)}</p>

          <p>
            Status:{" "}
            {student.marks >= 50 ? <Pass /> : <Fail />}
          </p>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;