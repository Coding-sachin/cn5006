import { useState } from "react";
import axios from "axios";

function AddEmployee() {
  const [employee, setEmployee] = useState({
    name: "",
    age: "",
    gender: "",
    salary: ""
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/persons", employee);
      alert("Employee Added Successfully");

      setEmployee({
        name: "",
        age: "",
        gender: "",
        salary: ""
      });
    } catch (err) {
      console.log(err);
      alert("Error adding employee");
    }
  };

  return (
    <div>
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={employee.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={employee.age}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="gender"
          placeholder="Gender"
          value={employee.gender}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={employee.salary}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Add Employee
        </button>

      </form>
    </div>
  );
}

export default AddEmployee;