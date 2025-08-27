import React from 'react';
import logo from "../../assets/logo.png"
const FooterLogo = () => {
    return (
        <div className='flex items-center'>
                    <img className='mb-2' src={logo} alt="" />
                        <h2 className='text-3xl -ml-2 font-extrabold text-[#ffffff] lg:text-[32px]'>ProFast</h2>
                </div>
    );
};

export default FooterLogo;