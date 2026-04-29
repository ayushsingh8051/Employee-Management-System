import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

export const columns = (onDepartmentDelete) => [
  {
    name: "S No.",
    selector: (row) => row.sno,
  },
  {
    name: "Department Name",
    selector: (row) => row.dep_name,
    sortable: true,
  },
  {
    name: "Action",
    cell: (row) => (
      <DepartmentButtons
        _id={row.id}
        onDepartmentDelete={onDepartmentDelete}
      />
    ),
  },
];

export const DepartmentButtons = ({ _id, onDepartmentDelete = () => {} }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleEdit = () => {
    navigate(`/admin-dashboard/department/${_id}`);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this department?"
    );
    if (!confirmDelete) return;

    setLoading(true);

    try {
      const response = await axios.delete(
        `http://localhost:5001/api/departments/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        onDepartmentDelete(id); // ✅ always safe now
      }
    } catch (error) {
      console.error("Error deleting department:", error);
      alert("Failed to delete department");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-2">
      <button
        className="px-3 py-1 bg-[#22333b] text-white"
        onClick={handleEdit}
      >
        Edit
      </button>

      <button
        className="px-3 py-1 bg-[#22333b] text-white disabled:opacity-50"
        onClick={() => handleDelete(_id)}
        disabled={loading}
      >
        {loading ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
};