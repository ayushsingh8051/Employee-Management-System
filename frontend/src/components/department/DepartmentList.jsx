import { Link } from "react-router-dom";
import DataTable from "react-data-table-component";
import { DepartmentButtons, columns } from "../../utils/DepartmentHelper";
import React, { useState, useEffect } from "react";
import axios from "axios";

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [filteredDepartments, setFilteredDepartments] = useState([]);
  const [deploading, setDepLoading] = useState(false);
  const [search, setSearch] = useState("");

  const onDepartmentDelete = (id) => {
    const updated = departments.filter((dep) => dep.id !== id);
    setDepartments(updated);
    setFilteredDepartments(updated);
  };

  useEffect(() => {
    const fetchDepartments = async () => {
      setDepLoading(true);

      try {
        const response = await axios.get(
          "http://localhost:5001/api/departments",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (response.data.success) {
          let sno = 1;

          const data = response.data.departments.map((dep) => ({
            id: dep._id,
            sno: sno++,
            dep_name: dep.dep_name,
          }));

          setDepartments(data);
          setFilteredDepartments(data);
        }
      } catch (error) {
        console.error(error);
        alert("Failed to fetch departments");
      } finally {
        setDepLoading(false);
      }
    };

    fetchDepartments();
  }, []);

  useEffect(() => {
    const result = departments.filter((dep) =>
      dep.dep_name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredDepartments(result);
  }, [search, departments]);

  return (
    <div className="min-h-screen bg-[#EAE0D5] p-6">

      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg border border-[#C6AC8F] p-6">

        {/* HEADER */}
        <div className="text-center mb-6 border-b border-[#C6AC8F] pb-3">
          <h3 className="text-2xl font-bold text-[#5E503F]">
            Manage Departments
          </h3>
        </div>

        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-4">

          <input
            type="text"
            placeholder="Search department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 border border-[#C6AC8F] rounded-md focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
          />

          <Link
            to="/admin-dashboard/add-department"
            className="bg-[#5E503F] hover:bg-[#C6AC8F] text-white px-5 py-2 rounded-md transition"
          >
            + Add Department
          </Link>

        </div>

        {/* TABLE */}
        <div className="rounded-md overflow-hidden border border-[#C6AC8F]">

          {deploading ? (
            <div className="text-center py-10 text-[#5E503F] font-semibold">
              Loading Departments...
            </div>
          ) : (
            <DataTable
              columns={columns(onDepartmentDelete)}
              data={filteredDepartments}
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
          )}

        </div>

      </div>
    </div>
  );
};

export default DepartmentList;