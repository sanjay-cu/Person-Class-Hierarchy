import React, { useState } from "react";
import "./App.css";

/* ========= Base Class ========= */
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getRole() {
    return "Person";
  }

  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

/* ========= Student Class ========= */
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  getRole() {
    return "Student";
  }

  getDetails() {
    return `${super.getDetails()}, Course: ${this.course}`;
  }
}

/* ========= Teacher Class ========= */
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  getRole() {
    return "Teacher";
  }

  getDetails() {
    return `${super.getDetails()}, Subject: ${this.subject}`;
  }
}

function App() {
  const [people, setPeople] = useState([]);
  const [type, setType] = useState("Person");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [extra, setExtra] = useState("");

  const handleAdd = () => {
    if (!name || !age) {
      alert("Please enter name and age");
      return;
    }

    let newPerson;

    if (type === "Student") {
      if (!extra) {
        alert("Please enter course");
        return;
      }
      newPerson = new Student(name, age, extra);
    } 
    else if (type === "Teacher") {
      if (!extra) {
        alert("Please enter subject");
        return;
      }
      newPerson = new Teacher(name, age, extra);
    } 
    else {
      newPerson = new Person(name, age);
    }

    setPeople([...people, newPerson]);
    setName("");
    setAge("");
    setExtra("");
  };

  const handleDelete = (index) => {
    const updated = people.filter((_, i) => i !== index);
    setPeople(updated);
  };

  return (
    <div className="container">
      <h1 className="heading">Person Class Hierarchy</h1>

      {/* Form Section */}
      <div className="form">
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="Person">Person</option>
          <option value="Student">Student</option>
          <option value="Teacher">Teacher</option>
        </select>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        {(type === "Student" || type === "Teacher") && (
          <input
            type="text"
            placeholder={type === "Student" ? "Enter Course" : "Enter Subject"}
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
          />
        )}

        <button onClick={handleAdd}>Add</button>
      </div>

      {/* Display Cards */}
      <div className="card-container">
        {people.map((person, index) => (
          <div key={index} className="card">
            <h2>{person.getRole()}</h2>
            <p>{person.getDetails()}</p>
            <button className="delete-btn" onClick={() => handleDelete(index)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      <footer className="footer">
        © 2026 React OOP Project
      </footer>
    </div>
  );
}

export default App;
