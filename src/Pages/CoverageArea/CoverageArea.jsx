// import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import BangladeshMap from "./BangladeshMap";
import { useLoaderData } from "react-router";


const CoverageArea = () => {
    const districtData=useLoaderData()
    
  return (
    <div className="bg-white mt-8 mb-[124px] py-20 px-[109px] rounded-xl">
      <h1 className="text-primary font-extrabold text-4xl  md:text-[56px]">
        We are available in 64 districts
      </h1>
      {/* search form */}
      <form
      className="my-12 flex items-center w-full max-w-xl bg-[#f2f5f8] rounded-full overflow-hidden"
    >
      <div className="pl-4 text-xl text-black">
        <FiSearch/>
      </div>
      <input
        type="text"
        placeholder="Search here"

        className="text-black flex-1 bg-transparent px-2 py-3 focus:outline-none text-md"
      />
      <button
        type="submit"
        className="bg-[#d5f265] text-black font-semibold px-6 py-3 rounded-full"
      >
        Search
      </button>
    </form>
    <div className="map">
        <h1 className="text-[30px] text-2xl font-extrabold text-primary"> We deliver almost all over Bangladesh</h1>

        <BangladeshMap districtData={districtData} />
    </div>
    </div>
  );
};

export default CoverageArea;
