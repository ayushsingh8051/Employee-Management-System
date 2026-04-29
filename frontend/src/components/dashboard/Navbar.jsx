import React from 'react';
import { useAuth } from '../../context/authContext';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <div className='flex justify-between items-center px-8 py-3 bg-[#c6ac8f] shadow-md'>
            
            <p className='text-gray-800 font-medium text-lg'>
                Welcome, {user?.name}
            </p>

            <button
                onClick={logout}
                className='bg-[#eae0d5] text-gray-800 px-6 py-1.5 rounded text-sm font-semibold 
                border border-[#5e503f] hover:bg-[#eae0d5] transition'
            >
                Logout
            </button>

        </div>
    );
};

export default Navbar;