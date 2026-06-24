import { useState , useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [studentName, setStudentName] = useState("")
  const [courseName ,setCousreName ] =useState("")
    const [grade ,setGrade] =useState('A+') 
    const [students,setStudent] =useState([])
    const inputRefFocus = useRef()
    const addStudent = ()=>{
      const newStudents ={
        name:studentName,
        course:courseName,
        grade:grade,
      };
    setStudent([...students,newStudents]);
    setStudentName("");
    setCousreName("")
    setGrade("")
    inputRefFocus.current.focus();
    };
const deleteStudent = (indexToDelete) => {
  const updatedStudents = students.filter(
    (_, index) => index !== indexToDelete
  );

  setStudent(updatedStudents);
};

  return (
    <>
    <div>
      <h3 >Student Management System</h3>
       <div>
        <label>Student Name</label>
        <br />
        <input
          type="text"
          ref={inputRefFocus}
          placeholder="Enter Student Name"
          value={studentName}
          onChange={(e)=>setStudentName(e.target.value)}
        />
      </div>
      <br />
       <div>
        <label>Cousre Name</label>
        <br />
        <input
          type="text"
          placeholder="Enter cousre Name"
          value={courseName}
          onChange={(e)=>setCousreName(e.target.value)}
        />
      </div>
      <br />
       <div>
        <label>Grade</label>
        <br />
        <select
         value={grade}
          onChange={(e)=>setGrade(e.target.value)}>
          <option>A+</option>
          <option>A</option>
          <option>B</option>
          <option>C</option>
          <option>D</option>
        </select>
      </div>
       <br />

      <button onClick={
        addStudent
 }
      >Add Student</button>
   
      <br/>
      <h2>Students List</h2>

<h2>Students List</h2>

<table className="student-table">
  <thead>
    <tr>
      <th>Name</th>
      <th>Course</th>
      <th>Grade</th>
      <th>Action</th>
    </tr>
  </thead>

  <tbody>
    {students.map((student, index) => (
      <tr key={index}>
        <td>{student.name}</td>
        <td>{student.course}</td>
        <td>{student.grade}</td>
        <td>
          <button onClick={() => deleteStudent(index)}>
            Delete
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

      {/* testing */}
    
    </div>
    </>
  )
}

export default App
