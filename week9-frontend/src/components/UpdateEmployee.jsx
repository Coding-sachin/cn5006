import { useState } from "react";
import axios from "axios";

function UpdateEmployee() {
  const [gender, setGender] = useState("");
  const [salary, setSalary] = useState("");

  const updateSalary = async () => {
    try {
      await axios.put("http://localhost:5000/api/persons/update-salary", {
        gender,
        salary
      });

      alert("Salary Updated Successfully");
    } catch (err) {
      console.log(err);
      alert("Error updating salary");
    }
  };

  return (
    <div>
      <h2>Update Employee Salary</h2>

      <input
        type="text"
        placeholder="Gender"
        value={gender}
        onChange={(e) => setGender(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="New Salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />

      <br /><br />

      <button onClick={updateSalary}>
        Update Salary
      </button>
    </div>
  );
}

export default UpdateEmployee;