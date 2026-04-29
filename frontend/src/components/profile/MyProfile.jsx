import React, { useEffect, useState } from "react";
import axios from "axios";

const MyProfile = () => {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyProfile = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5001/api/employees/profile/me",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        setEmployee(res.data.employee);
      } catch (error) {
        console.error(error);

        if (error.response?.status === 401) {
          alert("Unauthorized. Please login again.");
        } else {
          alert("Failed to load profile");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMyProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-600">No profile data found</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-[#eae0d5] min-h-screen">
      <h2 className="text-xl font-bold text-gray-800 mb-6">My Profile</h2>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-[#c6ac8f] h-24"></div>

        <div className="p-6 -mt-12">
          <div className="flex flex-col items-center text-center">
            {employee.image ? (
              <img
                src={`http://localhost:5001/uploads/${employee.image}`}
                alt="profile"
                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center border-4 border-white">
                No Image
              </div>
            )}

            <h3 className="mt-3 text-lg font-bold text-gray-800">
              {employee.name}
            </h3>

            <p className="text-sm text-gray-500">{employee.role}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <InfoBox label="Email" value={employee.email} />
            <InfoBox label="Phone" value={employee.phone} />
            <InfoBox label="Salary" value={`₹ ${employee.salary}`} />
            <InfoBox
              label="Date of Birth"
              value={
                employee.dob
                  ? new Date(employee.dob).toLocaleDateString("en-IN")
                  : "N/A"
              }
            />
            <InfoBox
              label="Department"
              value={employee.department?.dep_name || "N/A"}
            />
            <InfoBox label="Role" value={employee.role} />
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoBox = ({ label, value }) => (
  <div className="bg-[#eae0d5] border border-gray-200 rounded-lg p-3">
    <p className="text-xs text-gray-500 font-medium">{label}</p>
    <p className="text-gray-800 font-semibold">{value}</p>
  </div>
);

export default MyProfile;