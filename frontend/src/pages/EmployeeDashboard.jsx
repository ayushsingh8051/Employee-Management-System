import React from "react";
import { useAuth } from "../context/authContext";

import {
  FaUser,
  FaCalendarCheck,
  FaFileInvoiceDollar,
  FaSuitcase,
  FaCogs,
  FaTachometerAlt
} from "react-icons/fa";
import { useNavigate, Outlet, useLocation } from "react-router-dom";

const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));
  const employee = JSON.parse(localStorage.getItem("employee"));
  const { logout } = useAuth();

  const handleLogout = () => {
  localStorage.clear();
  logout(); // 🔥 IMPORTANT (from authContext if exists)
  navigate("/login", { replace: true }); // FIX REDIRECT ISSUE
};

  const isDashboardHome =
    location.pathname === "/employee-dashboard" ||
    location.pathname === "/employee-dashboard/";

  const isProfile = location.pathname.includes("/profile");

  return (
    <div className="flex h-screen bg-[#EAE0D5]">

      {/* SIDEBAR */}
      <div className="w-64 bg-[#5E503F] text-white flex flex-col">

        <div className="bg-[#C6AC8F] p-4 text-center">
          <h3 className="text-2xl text-black text-center font-pacific">
            Employee MS
          </h3>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-2">

          <SidebarItem
            icon={<FaTachometerAlt />}
            label="Dashboard"
            onClick={() => navigate("/employee-dashboard")}
            active={isDashboardHome}
          />

          <SidebarItem
            icon={<FaUser />}
            label="My Profile"
            onClick={() => navigate("/employee-dashboard/profile")}
            active={isProfile}
          />

          <SidebarItem icon={<FaCalendarCheck />} label="My Leaves" />
          <SidebarItem icon={<FaFileInvoiceDollar />} label="Salary Slips" />
          <SidebarItem icon={<FaCogs />} label="Setting" />

        </nav>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* NAVBAR */}
        <header className="bg-[#C6AC8F] text-white flex justify-between items-center px-8 py-3 shadow-md">
          <span className="font-medium text-gray-800 text-lg">
            Welcome, {user?.name || "Employee"}
          </span>

          <button
            onClick={handleLogout}
            className="bg-[#eae0d5] text-gray-800 px-6 py-1.5 rounded text-sm font-semibold border border-[#5e503f]"
          >
            Logout
          </button>
        </header>

        {/* MAIN AREA */}
        <main className="flex-1 overflow-y-auto p-6">

          <Outlet />

          {/* DASHBOARD HOME */}
          {isDashboardHome && (
            <>
              <h3 className="text-xl font-bold mb-6 text-gray-800">
                Dashboard
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <StatCard
                  icon={<FaCalendarCheck className="text-white text-2xl" />}
                  label="Leaves Taken"
                  value="4 Days"
                  iconBg="bg-[#22333b]"
                />

                <StatCard
                  icon={<FaSuitcase className="text-white text-2xl" />}
                  label="Remaining Leaves"
                  value="12 Days"
                  iconBg="bg-[#5e503f]"
                />

                {/* ✅ FIXED SALARY FROM DB */}
                <StatCard
                  icon={<FaFileInvoiceDollar className="text-white text-2xl" />}
                  label="Last Salary"
                  value={`₹ ${employee?.salary || "0"}`}
                  iconBg="bg-[#22333b]"
                />
              </div>

              <h3 className="text-xl font-bold text-center mb-6 text-gray-700">
                Recent Leave Requests
              </h3>

              <div className="max-w-4xl mx-auto space-y-4">
                <StatusRow label="Sick Leave" date="Jan 12, 2026" status="Approved" statusColor="bg-green-500" />
                <StatusRow label="Casual Leave" date="Feb 05, 2026" status="Pending" statusColor="bg-yellow-500" />
                <StatusRow label="Annual Leave" date="Mar 20, 2026" status="Rejected" statusColor="bg-red-500" />
              </div>
            </>
          )}

        </main>
      </div>
    </div>
  );
};

/* ================= SUB COMPONENTS ================= */

const SidebarItem = ({ icon, label, onClick, active }) => (
  <div
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 cursor-pointer rounded-lg mx-2 
    ${active ? "bg-[#c6ac8f]" : "hover:bg-[#0a0908]"}`}
  >
    {icon}
    <span>{label}</span>
  </div>
);

const StatCard = ({ icon, label, value, iconBg }) => (
  <div className="bg-white rounded-lg shadow-sm flex items-center overflow-hidden border border-gray-200">
    <div className={`${iconBg} p-6 h-full flex items-center`}>
      {icon}
    </div>
    <div className="p-4">
      <p className="text-gray-500 text-sm font-medium">{label}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

const StatusRow = ({ label, date, status, statusColor }) => (
  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center">
    <div>
      <p className="font-bold text-gray-800">{label}</p>
      <p className="text-xs text-gray-500">{date}</p>
    </div>
    <span className={`${statusColor} text-white px-3 py-1 rounded-full text-xs font-bold`}>
      {status}
    </span>
  </div>
);

export default EmployeeDashboard;