import React from 'react';
import { Outlet } from 'react-router';
import NavBar from '../Shared/Navbar/NavBar';
import Footer from '../Shared/Footer/Footer';

const RootLayout = () => {
    return (
        <div>
            <NavBar/>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default RootLayout;