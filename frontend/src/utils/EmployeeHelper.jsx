import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

// ✅ TABLE COLUMNS
export const columns = (onEmployeeDelete) => [
  {
    name: "S No.",
    selector: (row) => row.sno,
    width: "80px",
  },
  {
    name: "Employee Name",
    selector: (row) => row.name,
    sortable: true,
  },
  {
    name: "Email",
    selector: (row) => row.email,
  },
  {
    name: "Department",
    selector: (row) => row.department,
  },

  // ✅ FIXED DOB COLUMN
  {
    name: "DOB",
    selector: (row) => row.dob || "N/A",
    sortable: true,
  },

  {
    name: "Action",
    cell: (row) => (
      <EmployeeButtons
        _id={row.id}
        onEmployeeDelete={onEmployeeDelete}
      />
    ),
  },
];

// ✅ ACTION BUTTONS
export const EmployeeButtons = ({ _id, onEmployeeDelete }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleEdit = () => {
    navigate(`/admin-dashboard/employees/edit/${_id}`);
  };

  const handleView = () => {
    navigate(`/admin-dashboard/employees/view/${_id}`);
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Delete this employee?");
    if (!confirmDelete) return;

    try {
      setLoading(true);

      const res = await axios.delete(
        `http://localhost:5001/api/employees/${_id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        onEmployeeDelete(_id);
      }
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={handleView}
        className="px-2 py-1 bg-[#22333b] text-white rounded"
      >
        View
      </button>

      <button
        onClick={handleEdit}
        className="px-2 py-1 bg-[#22333b] text-white rounded"
      >
        Edit
      </button>

      <button
        onClick={handleDelete}
        disabled={loading}
        className="px-2 py-1 bg-[#22333b] text-white rounded"
      >
        {loading ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
};