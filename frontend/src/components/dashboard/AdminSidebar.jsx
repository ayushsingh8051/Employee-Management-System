import React from "react";
import { NavLink } from "react-router-dom";
import { FaBuilding, FaCalendarAlt, FaCogs, FaMoneyBillWave, FaTachometerAlt, FaUsers } from "react-icons/fa";

const AdminSidebar = () => {
    return (
        <div className="w-64 bg-[#5e503f] text-white flex flex-col h-screen">
            
            {/* LOGO SECTION */}
            <div className="bg-[#c6ac8f] p-4 text-center">
                <h3 className="text-2xl text-black font-pacific">Employee MS</h3>
            </div>

            {/* NAV LINKS */}
            <div className="flex-1 px-2 py-4 space-y-2">

                <NavLink
                    to="/admin-dashboard"
                    end
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg mx-2 transition-colors 
                        ${isActive ? "bg-[#c6ac8f] text-black" : "hover:bg-[#0a0908]"}`
                    }
                >
                    <FaTachometerAlt />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/admin-dashboard/employees"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg mx-2 transition-colors 
                        ${isActive ? "bg-[#c6ac8f] text-black" : "hover:bg-[#0a0908]"}`
                    }>
                    <FaUsers />
                    <span>Employee</span>
                </NavLink>

                <NavLink to="/admin-dashboard/departments"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg mx-2 transition-colors 
                        ${isActive ? "bg-[#c6ac8f] text-black" : "hover:bg-[#0a0908]"}`
                    }>
                    <FaBuilding />
                    <span>Department</span>
                </NavLink>

                <NavLink to="/admin-leave"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg mx-2 transition-colors 
                        ${isActive ? "bg-[#c6ac8f] text-black" : "hover:bg-[#0a0908]"}`
                    }>
                    <FaCalendarAlt />
                    <span>Leave</span>
                </NavLink>

                <NavLink to="/admin-salary"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg mx-2 transition-colors 
                        ${isActive ? "bg-[#c6ac8f] text-black" : "hover:bg-[#0a0908]"}`
                    }>
                    <FaMoneyBillWave />
                    <span>Salary</span>
                </NavLink>

                <NavLink to="/admin-settings"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg mx-2 transition-colors 
                        ${isActive ? "bg-[#c6ac8f] text-black" : "hover:bg-[#0a0908]"}`
                    }>
                    <FaCogs />
                    <span>Setting</span>
                </NavLink>

            </div>
        </div>
    );
};

export default AdminSidebar;