import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";



const AddEmployee = () => {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    salary: "",
    department: "",
    role: "",
    dob: "",
    image: null,
    password: "",
  });

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEmployee({
      ...employee,
      [name]: name === "salary" ? Number(value) : value,
    });
  };

  const handleImageChange = (e) => {
    setEmployee({
      ...employee,
      image: e.target.files[0],
    });
  };

  useEffect(() => {
    const fetchDepartments = async () => {
      setLoading(true);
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
          setDepartments(response.data.departments);
        }
      } catch (error) {
        console.error(error);
        alert("Failed to fetch departments");
      } finally {
        setLoading(false);
      }
    };

    fetchDepartments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      Object.keys(employee).forEach((key) => {
        formData.append(key, employee[key]);
      });

      const response = await axios.post(
        "http://localhost:5001/api/employees/add",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.success) {
        alert("Employee added successfully");
        navigate("/admin-dashboard/employees");
      }
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert(error.response?.data?.error || "Failed to add employee");
    }
  };

  return (
    <div className="min-h-screen bg-[#EAE0D5] flex items-center justify-center p-6">

      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg border border-[#C6AC8F] p-6">

        {/* HEADER */}
        <h2 className="text-2xl font-bold text-center text-[#5E503F] mb-6">
          Add New Employee
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* GRID INPUTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              onChange={handleChange}
              className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
              required
            />

            <input
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
              className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
              required
            />

            <input
              type="number"
              name="salary"
              placeholder="Salary"
              onChange={handleChange}
              className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
              required
            />

            <input
              type="date"
              name="dob"
              onChange={handleChange}
              className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
              required
            />

          </div>

          {/* IMAGE UPLOAD */}
          <div className="border border-dashed border-[#5E503F] p-4 rounded text-center bg-[#F7F3EE]">

            <input
              type="file"
              name="image"
              onChange={handleImageChange}
              className="w-full"
            />

            {employee.image && (
              <img
                src={URL.createObjectURL(employee.image)}
                alt="preview"
                className="w-24 h-24 rounded-full object-cover mx-auto mt-3 border-2 border-[#C6AC8F]"
              />
            )}

          </div>

          {/* DROPDOWNS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <select
              name="department"
              onChange={handleChange}
              className="w-full border border-[#C6AC8F] p-2 rounded focus:ring-2 focus:ring-[#5E503F]"
              required
            >
              <option value="">Select Department</option>
              {departments.map((dep) => (
                <option key={dep._id} value={dep._id}>
                  {dep.dep_name}
                </option>
              ))}
            </select>

            <select
              name="role"
              onChange={handleChange}
              className="w-full border border-[#C6AC8F] p-2 rounded focus:ring-2 focus:ring-[#5E503F]"
              required
            >
              <option value="">Select Role</option>
              <option value="employee">Employee</option>
              <option value="admin">Admin</option>
            </select>

          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full bg-[#5E503F] text-white py-2 rounded hover:bg-[#3f352a] transition font-semibold"
          >
            Add Employee
          </button>

        </form>

      </div>
    </div>
  );
};

export default AddEmployee;