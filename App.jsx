import { useState } from "react";
import "./App.css";

function App() {

  const [studentName, setStudentName] = useState("");
  const [batch, setBatch] = useState("Batch A");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  const [records, setRecords] = useState([]);

  const handleAttendance = () => {

    if(studentName === "" || date === ""){
      alert("Please fill all fields");
      return;
    }

    const newRecord = {
      studentName,
      batch,
      date,
      status
    };

    setRecords([...records,newRecord]);

    alert("Attendance Marked Successfully");

    setStudentName("");
    setDate("");
  };

  return (
    <div className="app">

      <div className="dashboard-card">

        <div className="header">
          <h1>📋 Trainer Session Attendance Dashboard</h1>
          <p>Manage and Track Student Attendance Efficiently</p>
        </div>

        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e)=>setStudentName(e.target.value)}
        />

        <select
          value={batch}
          onChange={(e)=>setBatch(e.target.value)}
        >
          <option>Batch A</option>
          <option>Batch B</option>
          <option>Batch C</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e)=>setDate(e.target.value)}
        />

        <select
          value={status}
          onChange={(e)=>setStatus(e.target.value)}
        >
          <option>Present</option>
          <option>Absent</option>
        </select>

        <button onClick={handleAttendance}>
          Mark Attendance
        </button>

      </div>

      <div className="table-section">

        <h2>Attendance Records</h2>

        <table>

          <thead>
            <tr>
              <th>Student</th>
              <th>Batch</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

          {records.map((item,index)=>(
            <tr key={index}>
              <td>{item.studentName}</td>
              <td>{item.batch}</td>
              <td>{item.date}</td>
              <td>{item.status}</td>
            </tr>
          ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;