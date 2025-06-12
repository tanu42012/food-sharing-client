import React, { use } from 'react';
import { NavLink } from 'react-router';
import { FaSearch } from "react-icons/fa";
import '../NavbarCss/./Navbar.css'
import { SiFoodpanda } from "react-icons/si";
import { AuthContext } from '../../../provider/AuthProvider';
import Swal from 'sweetalert2';
import userIcon from "../../../assets/./user.png";


const Navbar = () => {
    const {logOut}=use(AuthContext);

    const handleLogout = () => {
        // console.log('user try log out');
        logOut()
            .then(() => {
                // alert('You are logged out successfully');
                Swal.fire('User logged out successfully')
            })
            .catch((error) => {
                console.log(error);
            });
    };
    const {user}=use(AuthContext);
    const links = <>
        <li className='font-bold'><NavLink to='/'>Home</NavLink></li>
        <li className='font-bold'><NavLink to='/availableFood'>Available Foods
        </NavLink></li>
        <li className='font-bold'><NavLink to='/addFood'>Add Food 
        </NavLink></li>
        <li className='font-bold'><NavLink to='/manageFood'>Manage My Foods
        </NavLink></li>
        <li className='font-bold'><NavLink to='/myFood'>My Food Requests
        </NavLink></li>
        

        

    </>
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                {/* <div>{user && user.email}</div> */}
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {
                            links
                        }
                    </ul>
                </div>
                <a className="btn btn-ghost text-2xl gap-3"><SiFoodpanda />Food Sharing Website</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {
                        links
                    }
                </ul>
            </div>
           
            <div className="navbar-end gap-4">
                {/* <NavLink className="btn bg-base-800 rounded-xl " to='/register'>Register</NavLink>
                <NavLink className="btn bg-base-800 rounded-xl" to='/login'>Login</NavLink> */}
                 <div className="relative group cursor-pointer">
                        <img className='w-12 rounded-full hover:{user.displayName,contactInfo,availability}' src={`${user ? user.photoURL : userIcon}`} alt="" />
                        {user && (
                            <div className="absolute hidden group-hover:block bg-white text-black text-sm rounded px-2 py-1 shadow-lg top-14 left-1/2 transform -translate-x-1/2 z-50 whitespace-nowrap">
                                {user.displayName}
                            </div>
                        )}
                    </div>
                

                {
                        user ? (
                            <button onClick={handleLogout} className='btn btn-primary rounded-xl'>Logout</button>
                        ) : (
                            <NavLink to='/login' className="btn">Login</NavLink>
                        )
                    }
                    {
                        !user && (
                            <NavLink to="/register" className="btn">Register</NavLink>
                        )
                    }
            </div>
        </div>
    );
};

export default Navbar;

// import React, { use } from 'react';
// import { NavLink } from 'react-router';
// import { FaSearch } from "react-icons/fa";
// import '../NavbarCss/Navbar.css';
// import { SiFoodpanda } from "react-icons/si";
// import { AuthContext } from '../../../provider/AuthProvider';
// import Swal from 'sweetalert2';
// import userIcon from "../../../assets/user.png";

// const Navbar = () => {
//     const { logOut } = use(AuthContext);

//     const handleLogout = () => {
//         logOut()
//             .then(() => {
//                 Swal.fire('User logged out successfully');
//             })
//             .catch((error) => {
//                 console.log(error);
//             });
//     };

//     const { user } = use(AuthContext);

//     const links = (
//         <>
//             <li className='font-semibold text-base'><NavLink to='/'>Home</NavLink></li>
//             <li className='font-semibold text-base'><NavLink to='/availableFood'>Available Foods</NavLink></li>
//             <li className='font-semibold text-base'><NavLink to='/addFood'>Add Food</NavLink></li>
//             <li className='font-semibold text-base'><NavLink to='/manageFood'>Manage My Foods</NavLink></li>
//             <li className='font-semibold text-base'><NavLink to='/myFood'>My Food Requests</NavLink></li>
//         </>
//     );

//     return (
//         <div className="navbar bg-base-100 shadow-sm px-2 sm:px-4 md:px-6 lg:px-8">
//             {/* Navbar Start */}
//             <div className="navbar-start">
//                 <div className="dropdown">
//                     <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
//                         </svg>
//                     </div>
//                     <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow">
//                         {links}
//                     </ul>
//                 </div>

//                 {/* Logo */}
//                 <a className="btn btn-ghost text-xl sm:text-2xl gap-2 flex items-center">
//                     <SiFoodpanda className="text-pink-500 text-2xl" />
//                     <span className='hidden xs:inline'>Food Sharing</span>
//                 </a>
//             </div>

//             {/* Navbar Center */}
//             <div className="navbar-center hidden lg:flex">
//                 <ul className="menu menu-horizontal px-1">
//                     {links}
//                 </ul>
//             </div>

//             {/* Navbar End */}
//             <div className="navbar-end gap-3 flex items-center">
//                 {/* User Profile */}
//                 <div className="relative group cursor-pointer">
//                     <img
//                         className="w-10 h-10 rounded-full object-cover"
//                         src={`${user ? user.photoURL : userIcon}`}
//                         alt="user"
//                     />
//                     {user && (
//                         <div className="absolute hidden group-hover:block bg-white text-black text-sm rounded px-2 py-1 shadow-lg top-12 left-1/2 transform -translate-x-1/2 z-50 whitespace-nowrap">
//                             {user.displayName}
//                         </div>
//                     )}
//                 </div>

//                 {/* Auth Buttons */}
//                 {user ? (
//                     <button onClick={handleLogout} className="btn btn-sm sm:btn-md btn-primary rounded-xl">
//                         Logout
//                     </button>
//                 ) : (
//                     <>
//                         <NavLink to='/login' className="btn btn-sm sm:btn-md">
//                             Login
//                         </NavLink>
//                         <NavLink to="/register" className="btn btn-sm sm:btn-md">
//                             Register
//                         </NavLink>
//                     </>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default Navbar;
