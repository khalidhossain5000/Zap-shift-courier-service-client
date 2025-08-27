import React from 'react';

const ServiceCard = ({service}) => {
    const { title, description, icon:Icon }=service
    
    return (
    <div className="bg-white  rounded-xl shadow-md p-5 hover:shadow-lg transition duration-300 px-6 py-8 hover:bg-[#caeb66]  ">
      <div className="text-4xl text-blue-600 mb-4 flex justify-center bg-[#f1f0fd] rounded-full p-6 max-w-[88px] mx-auto">
        <Icon className="text-[#FD8087]"/>
      </div>
      <h3 className="text-2xl font-bold text-[#03373D] mb-2">{title}</h3>
      <p className="text-[#606060] font-medium text-sm lg:text-[16px]">{description}</p>
    </div>
    );
};

export default ServiceCard;