import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Shared/Navbar';
import Footer from '../Shared/Footer';

const RootLayout = () => {
    return (
        <div>
            <div>
            <Navbar></Navbar>
            </div>
            <div><Outlet></Outlet>
            </div>
            <div className='mt-4'>
            <Footer></Footer>
            </div>
            
            
        </div>
    );
};

export default RootLayout;