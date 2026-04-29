import React from 'react';

const SummaryCard = ({ icon, title, value, color }) => {
    return (
        <div className='bg-white rounded-lg shadow-sm flex overflow-hidden border border-gray-200'>

            {/* ICON SECTION */}
            <div className={`${color} p-6 flex items-center justify-center text-white`}>
                <div className='text-2xl'>
                    {icon}
                </div>
            </div>

            {/* TEXT SECTION */}
            <div className='p-4'>
                <p className='text-gray-500 text-sm font-medium'>{title}</p>
                <p className='text-2xl font-bold text-gray-800'>{value}</p>
            </div>

        </div>
    );
};

export default SummaryCard;