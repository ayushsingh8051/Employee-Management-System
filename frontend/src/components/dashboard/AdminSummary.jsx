import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SummaryCard from './SummaryCard';
import {
    FaBuilding,
    FaCheckCircle,
    FaFileAlt,
    FaHourglassHalf,
    FaMoneyBillWave,
    FaTimesCircle,
    FaUsers
} from 'react-icons/fa';

const AdminSummary = () => {

    const [counts, setCounts] = useState({
        employees: 0,
        departments: 0
    });

    useEffect(() => {
        const fetchCounts = async () => {
            try {
                const token = localStorage.getItem("token");

                const [empRes, depRes] = await Promise.all([
                    axios.get("http://localhost:5001/api/employees/count", {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    axios.get("http://localhost:5001/api/departments/count", {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                ]);

                setCounts({
                    employees: empRes.data.count,
                    departments: depRes.data.count
                });

            } catch (error) {
                console.log(error);
            }
        };

        fetchCounts();
    }, []);

    return (
        <div className='p-6 bg-[#eae0d5] min-h-screen'>

            <h3 className='text-xl font-bold mb-6 text-gray-800'>
                Dashboard Overview
            </h3>

            {/* TOP CARDS */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'>
                
                {/* ✅ ONLY THIS TWO ARE NOW DYNAMIC */}
                <SummaryCard 
                    icon={<FaUsers />} 
                    title="Total Employees" 
                    value={counts.employees} 
                    color="bg-[#22333b]" 
                />

                <SummaryCard 
                    icon={<FaBuilding />} 
                    title="Total Departments" 
                    value={counts.departments} 
                    color="bg-[#5e503f]" 
                />

                {/* ❗ KEEP AS STATIC (NO CHANGE REQUESTED) */}
                <SummaryCard 
                    icon={<FaMoneyBillWave />} 
                    title="Monthly Salary" 
                    value="$50,000" 
                    color="bg-[#22333b]" 
                />
            </div>

            {/* LEAVE SECTION (UNCHANGED) */}
            <h3 className='text-xl font-bold text-center mb-6 text-gray-700'>
                Leave Details
            </h3>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto'>
                <SummaryCard icon={<FaFileAlt />} title="Leave Applied" value={5} color="bg-[#22333b]" />
                <SummaryCard icon={<FaCheckCircle />} title="Leave Approved" value={3} color="bg-[#5e503f]" />
                <SummaryCard icon={<FaHourglassHalf />} title="Leave Pending" value={4} color="bg-[#c6ac8f]" />
                <SummaryCard icon={<FaTimesCircle />} title="Leave Rejected" value={1} color="bg-[#0a0908]" />
            </div>

        </div>
    );
};

export default AdminSummary;