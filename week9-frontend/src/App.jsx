import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";
import UpdateEmployee from "./components/UpdateEmployee";

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: "20px" }}>
        <h1>Employee Management System</h1>

        <nav style={{ marginBottom: "20px" }}>
          <Link to="/">Employee List</Link> |{" "}
          <Link to="/add">Add Employee</Link> |{" "}
          <Link to="/update">Update Employee</Link>
        </nav>

        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/add" element={<AddEmployee />} />
          <Route path="/update" element={<UpdateEmployee />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;