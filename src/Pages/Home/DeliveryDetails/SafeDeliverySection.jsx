import React from "react";
import SafeImage from "../../../assets/safe-delivery.png"; // use your uploaded image path

const SafeDeliverySection = () => {
  return (
    <div className="py-20 mt-6 border-y border-dashed border-[#003333]">


      <div className="bg-white rounded-2xl p-8  flex flex-col md:flex-row items-center gap-3 my-12">
        {/* Image Section */}
      <div className="">
        <img
          src={SafeImage}
          alt="Safe Delivery"
          className="full object-contain"
        />
      </div>
      {/* Divider */}
      <div className="hidden md:block border-l border-dashed border-[#003333] h-40 mx-9"></div>

      {/* Text Section */}
      <div className="w-full text-center md:text-left">
        <h2 className="text-2xl md:text-3xl font-bold text-[#003333] mb-2">
          100% Safe Delivery
        </h2>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
          We ensure your parcels are handled with the utmost care and delivered
          securely to their destination. Our reliable process guarantees safe
          and damage-free delivery every time.
        </p>
      </div>
      </div>       
      
      {/* 2 */}
      
      <div className="bg-white rounded-2xl p-8 flex flex-col md:flex-row items-center gap-3 my-12">
        {/* Image Section */}
      <div className="">
        <img
          src={SafeImage}
          alt="Safe Delivery"
          className="full object-contain"
        />
      </div>
      {/* Divider */}
      <div className="hidden md:block border-l border-dashed border-[#003333] h-40 mx-9"></div>

      {/* Text Section */}
      <div className="w-full text-center md:text-left">
        <h2 className="text-2xl md:text-3xl font-bold text-[#003333] mb-2">
          100% Safe Delivery
        </h2>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
          We ensure your parcels are handled with the utmost care and delivered
          securely to their destination. Our reliable process guarantees safe
          and damage-free delivery every time.
        </p>
      </div>
      </div>       
      


      {/* 3*/}
      
      
      <div className="bg-white rounded-2xl p-8 flex flex-col md:flex-row items-center gap-3 my-12">
        {/* Image Section */}
      <div className="">
        <img
          src={SafeImage}
          alt="Safe Delivery"
          className="full object-contain"
        />
      </div>
      {/* Divider */}
      <div className="hidden md:block border-l border-dashed border-[#003333] h-40 mx-9"></div>

      {/* Text Section */}
      <div className="w-full text-center md:text-left">
        <h2 className="text-2xl md:text-3xl font-bold text-[#003333] mb-2">
          100% Safe Delivery
        </h2>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
          We ensure your parcels are handled with the utmost care and delivered
          securely to their destination. Our reliable process guarantees safe
          and damage-free delivery every time.
        </p>
      </div>
      </div>      
      
     
    </div>
  );
};

export default SafeDeliverySection;
