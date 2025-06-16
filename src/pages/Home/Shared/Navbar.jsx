
import React from 'react';
import { NavLink } from 'react-router-dom';

import '../NavbarCss/Navbar.css';
import { AuthContext } from '../../../provider/AuthProvider';
import Swal from 'sweetalert2';
import userIcon from "../../../assets/user.png";
import Loading from '../../AvailableFood/Loading';
import { SiFoodpanda } from 'react-icons/si';
  // <-- import your Loading component

const Navbar = () => {
    const { user, logOut, loading } = React.useContext(AuthContext);

    const handleLogout = () => {
        logOut()
            .then(() => {
                Swal.fire('User logged out successfully')
            })
            .catch((error) => {
                console.log(error);
            });
    };

    // Show loading spinner if auth is loading
    if (loading) {
        return <Loading />;
    }

    const links = <>
        <li className='font-bold'><NavLink to='/'>Home</NavLink></li>
        <li className='font-bold'><NavLink to='/availableFood'>Available Foods</NavLink></li>
        <li className='font-bold'><NavLink to='/addFood'>Add Food</NavLink></li>
        <li className='font-bold'><NavLink to='/manageFood'>Manage My Foods</NavLink></li>
        <li className='font-bold'><NavLink to='/myFood'>My Food Requests</NavLink></li>
    </>;

    return (
      <div>
        <h2 className='text-4xl font-bold text-center text-blue-600 mt-4 underline'>Food Sharing Websites</h2>
         <div className="navbar bg-base-100 shadow-sm mt-4">
            
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <a className="btn btn-ghost text-2xl gap-1"><SiFoodpanda />Food Sharing </a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>

            <div className="navbar-end gap-2">
                <div className="relative group cursor-pointer">
                    <img className='w-10 rounded-full' src={`${user ? user.photoURL : userIcon}`} alt="" />
                    {user && (
                        <div className="absolute hidden group-hover:block bg-white text-black text-sm rounded px-2 py-1 shadow-lg top-14 left-1/2 transform -translate-x-1/2 z-50 whitespace-nowrap">
                            {user.displayName}
                        </div>
                    )}
                </div>

                {user ? (
                    <button onClick={handleLogout} className='btn btn-primary rounded-xl'>Logout</button>
                ) : (
                    <>
                        <NavLink to='/login' className="btn">Login</NavLink>
                        <NavLink to="/register" className="btn">Register</NavLink>
                    </>
                )}
            </div>
        </div>
      </div>
    );
};

export default Navbar;

