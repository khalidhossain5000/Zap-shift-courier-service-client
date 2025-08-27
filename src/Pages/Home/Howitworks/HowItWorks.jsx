import React from "react";
import icon from "../../../assets/bookingIcon.png";
const HowItWorks = () => {
  return (
    <div className="py-16">
      <h1 className="text-3xl lg:text-[32px] font-extrabold text-[#03373D]">How it Works</h1>
      <div className="card-cmtatner flex items-center gap-6 mt-8">
        {/* card --1 */}
        <div className="p-6 bg-white rounded-3xl">
          <img src={icon} alt="" />
          <h2 className="mt-8 mb-4 font-bold text-xl text-[#03373D]">
            Booking Pick & Drop
          </h2>
          <p className="font-medium text-[16px] text-[#606060]">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
        {/* card --2*/}
        <div className="p-6 bg-white rounded-3xl">
          <img src={icon} alt="" />
          <h2 className="mt-8 mb-4 font-bold text-xl text-[#03373D]">
            Cash On Delivery
          </h2>
          <p className=" font-medium text-[16px] text-[#606060]">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
        {/* card --3*/}
        <div className="p-6 bg-white rounded-3xl">
          <img src={icon} alt="" />
          <h2 className="mt-8 mb-4 font-bold text-xl text-[#03373D]">
            Delivery Hub
          </h2>
          <p className="font-medium text-[16px] text-[#606060]">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
        {/* card --4*/}
        <div className="p-6 bg-white rounded-3xl">
          <img src={icon} alt="" />
          <h2 className="mt-8 mb-4 font-bold text-xl text-[#03373D]">
            Booking SME & Corporate
          </h2>
          <p className="font-medium text-[16px] text-[#606060]">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
