import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const EditDepartment = () => {
  const { id } = useParams();
  const [department, setDepartment] = useState({
    dep_name: "",
    description: "",
  });
  const [depLoading, setDepLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDepartment({ ...department, [name]: value });
  };

  useEffect(() => {
    if (!id) return;

    const fetchDepartments = async () => {
      setDepLoading(true);
      try {
        const response = await axios.get(
          `http://localhost:5001/api/departments/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (response.data.success) {
          setDepartment(response.data.department);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setDepLoading(false);
      }
    };

    fetchDepartments();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:5001/api/departments/${id}`,
        department,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        navigate("/admin-dashboard/departments");
      }
    } catch (error) {
      if (error.response && error.response.data.success) {
        alert(error.response.data.message);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#EAE0D5] flex items-center justify-center p-6">

      {depLoading ? (
        <div className="text-[#5E503F] font-semibold text-lg">
          Loading...
        </div>
      ) : (
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg border border-[#C6AC8F] p-6">

          {/* HEADER */}
          <h2 className="text-2xl font-bold text-center text-[#5E503F] mb-6">
            Edit Department
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* NAME */}
            <div>
              <label className="block text-sm font-semibold text-[#5E503F] mb-1">
                Department Name
              </label>

              <input
                type="text"
                name="dep_name"
                onChange={handleChange}
                value={department.dep_name}
                placeholder="Enter department name"
                className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
                required
              />
            </div>

            {/* DESCRIPTION */}
            <div>
              <label className="block text-sm font-semibold text-[#5E503F] mb-1">
                Description
              </label>

              <textarea
                name="description"
                onChange={handleChange}
                value={department.description}
                placeholder="Enter department description"
                rows={5}
                className="w-full border border-[#C6AC8F] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5E503F]"
                required
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-[#5E503F] hover:bg-[#3f352a] text-white font-semibold py-2 rounded transition"
            >
              Update Department
            </button>

          </form>
        </div>
      )}
    </div>
  );
};

export default EditDepartment;