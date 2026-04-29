import { Link } from "react-router-dom";
import DataTable from "react-data-table-component";
import { columns } from "../../utils/EmployeeHelper";
import React, { useState, useEffect } from "react";
import axios from "axios";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const onEmployeeDelete = (id) => {
    const updated = employees.filter((emp) => emp.id !== id);
    setEmployees(updated);
    setFilteredEmployees(updated);
  };

  useEffect(() => {
    const fetchEmployees = async () => {
      setLoading(true);

      try {
        const response = await axios.get(
          "http://localhost:5001/api/employees",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (response.data.success) {
          let sno = 1;

          const data = response.data.employees.map((emp) => ({
            id: emp._id,
            sno: sno++,
            name: emp.name,
            email: emp.email,
            department: emp.department?.dep_name || "N/A",
            dob: emp.dob
              ? new Date(emp.dob).toLocaleDateString("en-IN")
              : "N/A",
            image: emp.image || null,
          }));

          setEmployees(data);
          setFilteredEmployees(data);
        }
      } catch (error) {
        console.error(error);
        alert("Failed to fetch employees");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  useEffect(() => {
    const result = employees.filter(
      (emp) =>
        emp.name.toLowerCase().includes(search.toLowerCase()) ||
        emp.email.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredEmployees(result);
  }, [search, employees]);

  return (
    <div className="min-h-screen bg-[#EAE0D5] p-6">
      {loading ? (
        <div className="text-center mt-10 text-[#5E503F] font-semibold">
          Loading...
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md border border-[#C6AC8F] p-6">

          {/* HEADER */}
          <div className="text-center mb-6 border-b border-[#C6AC8F] pb-3">
            <h3 className="text-2xl font-bold text-[#5E503F]">
              Manage Employees
            </h3>
          </div>

          {/* SEARCH + BUTTON */}
          <div className="flex justify-between items-center mb-4">

            <input
              type="text"
              placeholder="Search employee..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-4 py-2 border border-[#C6AC8F] rounded-md focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
            />

            {/* ADMIN ONLY */}
            {user?.role === "admin" && (
              <Link
                to="/admin-dashboard/add-employee"
                className="bg-[#5E503F] hover:bg-[#C6AC8F] text-white px-5 py-2 rounded-md transition"
              >
                + Add Employee
              </Link>
            )}
          </div>

          {/* TABLE WRAPPER */}
          <div className="rounded-md overflow-hidden border border-[#C6AC8F]">
            <DataTable
              columns={columns(onEmployeeDelete)}
              data={filteredEmployees}
              pagination
              highlightOnHover
              customStyles={{
                headRow: {
                  style: {
                    backgroundColor: "#5E503F",
                    color: "white",
                    fontWeight: "bold",
                    fontSize: "14px",
                  },
                },
                rows: {
                  style: {
                    fontSize: "13px",
                  },
                },
                pagination: {
                  style: {
                    backgroundColor: "#EAE0D5",
                  },
                },
              }}
              responsive
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeList;