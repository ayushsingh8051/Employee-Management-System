import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const ViewEmployee = () => {
  const { id } = useParams();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5001/api/employees/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (res.data.success) {
          setEmployee(res.data.employee);
        }
      } catch (error) {
        console.error(error);
        alert("Failed to fetch employee details");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  if (loading)
    return (
      <div className="text-center mt-10 text-[#5E503F] font-semibold">
        Loading...
      </div>
    );

  if (!employee)
    return (
      <div className="text-center mt-10 text-[#5E503F] font-semibold">
        No Data Found
      </div>
    );

  return (
    <div className="min-h-screen bg-[#EAE0D5] flex items-center justify-center p-6">

      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg border border-[#C6AC8F] p-6">

        {/* HEADER */}
        <h2 className="text-2xl font-bold text-center text-[#5E503F] mb-6">
          Employee Details
        </h2>

        {/* IMAGE */}
        <div className="flex justify-center mb-6">
          {employee.image ? (
            <img
              src={`http://localhost:5001/uploads/${employee.image}`}
              alt="profile"
              className="w-36 h-36 rounded-full object-cover border-4 border-[#C6AC8F] shadow-md"
            />
          ) : (
            <div className="w-36 h-36 rounded-full bg-[#C6AC8F] flex items-center justify-center text-white font-semibold">
              No Image
            </div>
          )}
        </div>

        {/* DETAILS CARD */}
        <div className="space-y-4 text-gray-700">

          <div className="flex justify-between border-b border-[#C6AC8F] pb-2">
            <span className="font-semibold text-[#5E503F]">Name</span>
            <span>{employee.name}</span>
          </div>

          <div className="flex justify-between border-b border-[#C6AC8F] pb-2">
            <span className="font-semibold text-[#5E503F]">Email</span>
            <span>{employee.email}</span>
          </div>

          <div className="flex justify-between border-b border-[#C6AC8F] pb-2">
            <span className="font-semibold text-[#5E503F]">Phone</span>
            <span>{employee.phone}</span>
          </div>

          <div className="flex justify-between border-b border-[#C6AC8F] pb-2">
            <span className="font-semibold text-[#5E503F]">Salary</span>
            <span className="font-bold text-green-700">
              ₹{employee.salary}
            </span>
          </div>

          <div className="flex justify-between border-b border-[#C6AC8F] pb-2">
            <span className="font-semibold text-[#5E503F]">Role</span>
            <span>{employee.role}</span>
          </div>

          <div className="flex justify-between border-b border-[#C6AC8F] pb-2">
            <span className="font-semibold text-[#5E503F]">DOB</span>
            <span>
              {employee.dob
                ? new Date(employee.dob).toLocaleDateString("en-IN")
                : "N/A"}
            </span>
          </div>

          <div className="flex justify-between ">
            <span className="font-semibold text-[#5E503F]">Department</span>
            <span>{employee.department?.dep_name || "N/A"}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ViewEmployee;