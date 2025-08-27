import React from "react";
import { NavLink } from "react-router";
import ProFastLogo from "../Logo/ProFastLogo";
import useAuth from "../../hooks/useAuth";
// import ProFastLogo from "../ProFastLogo/ProFastLogo";

const NavBar = () => {
  const {user,logOut}=useAuth()
  const handleLogOut=()=>{
    logOut()
    .then(()=>{
      alert("log out success")
      
    })
  }
  const navItems = (
    <>
      <li><NavLink to='/'>Home</NavLink></li>
      <li><NavLink to='/coverage'>Coverage</NavLink></li>
      <li><NavLink to='/about'>About</NavLink></li>
      <li><NavLink to='/add-parcel'>Add Parcel</NavLink></li>
      <li><NavLink to='/be-a-rider'>Be A Rider</NavLink></li>
      {
        user && <div className="flex items-center gap-6"><h1 className="font-bold text-xl">{user?.displayName}</h1> <img className="w-12 h-12 rounded-full" src={user?.photoURL} alt="" />
        <li><NavLink to='/dashboard'>DashoBoard</NavLink></li>
        </div>
      }
    </>
  );
  return (
    <div className="navbar rounded-2xl px-8 py-5 bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {navItems}
          </ul>
        </div>
        <ProFastLogo/>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-[#606060] font-medium text-[16px]">
         {navItems}
        </ul>
      </div>
      <div className="navbar-end">
        <button onClick={handleLogOut} className="btn">SIgn Out</button>
      </div>
    </div>
  );
};

export default NavBar;
