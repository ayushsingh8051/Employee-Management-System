import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditEmployee = () => {
  const { id } = useParams();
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
  });

  const [preview, setPreview] = useState(null);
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
    const file = e.target.files[0];

    setEmployee({
      ...employee,
      image: file,
    });

    setPreview(URL.createObjectURL(file));
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const [empRes, depRes] = await Promise.all([
          axios.get(`http://localhost:5001/api/employees/${id}`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }),
          axios.get("http://localhost:5001/api/departments", {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }),
        ]);

        if (empRes.data.success) {
          const emp = empRes.data.employee;

          setEmployee({
            name: emp.name || "",
            email: emp.email || "",
            phone: emp.phone || "",
            salary: emp.salary || "",
            department: emp.department?._id || "",
            role: emp.role || "",
            dob: emp.dob
              ? new Date(emp.dob).toISOString().split("T")[0]
              : "",
            image: null,
          });

          if (emp.image) {
            setPreview(`http://localhost:5001/uploads/${emp.image}`);
          }
        }

        if (depRes.data.success) {
          setDepartments(depRes.data.departments);
        }
      } catch (error) {
        console.error(error);
        alert("Failed to load employee data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      Object.keys(employee).forEach((key) => {
        formData.append(key, employee[key]);
      });

      const res = await axios.put(
        `http://localhost:5001/api/employees/edit/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.success) {
        alert("Employee updated successfully");
        navigate("/admin-dashboard/employees");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to update employee");
    }
  };

  return (
    <div className="min-h-screen bg-[#EAE0D5] flex items-center justify-center p-6">

      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg border border-[#C6AC8F] p-6">

        {/* HEADER */}
        <h2 className="text-2xl font-bold text-center text-[#5E503F] mb-6">
          Edit Employee
        </h2>

        {loading ? (
          <div className="text-center text-[#5E503F] font-semibold">
            Loading...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* GRID INPUTS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input
                name="name"
                value={employee.name}
                onChange={handleChange}
                className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
                required
              />

              <input
                name="email"
                value={employee.email}
                onChange={handleChange}
                className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
                required
              />

              <input
                name="phone"
                value={employee.phone}
                onChange={handleChange}
                className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
                required
              />

              <input
                type="number"
                name="salary"
                value={employee.salary}
                onChange={handleChange}
                className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
                required
              />

              <input
                type="date"
                name="dob"
                value={employee.dob}
                onChange={handleChange}
                className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
                required
              />

            </div>

            {/* IMAGE SECTION */}
            <div className="border border-dashed border-[#5E503F] p-4 rounded bg-[#F7F3EE] text-center">

              <input
                type="file"
                onChange={handleImageChange}
                className="w-full"
              />

              {preview && (
                <img
                  src={preview}
                  alt="preview"
                  className="w-24 h-24 rounded-full object-cover mx-auto mt-3 border-2 border-[#C6AC8F]"
                />
              )}

            </div>

            {/* DROPDOWNS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <select
                name="department"
                value={employee.department}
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
                value={employee.role}
                onChange={handleChange}
                className="w-full border border-[#C6AC8F] p-2 rounded focus:ring-2 focus:ring-[#5E503F]"
                required
              >
                <option value="">Select Role</option>
                <option value="employee">Employee</option>
                <option value="admin">Admin</option>
              </select>

            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-[#5E503F] text-white py-2 rounded hover:bg-[#3f352a] transition font-semibold"
            >
              Update Employee
            </button>

          </form>
        )}

      </div>
    </div>
  );
};

export default EditEmployee;