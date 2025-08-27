import React from 'react';
import image from "../../../assets/location-merchant.png"
const BeMarchent = () => {
    return (
<div className="bg-[url('assets/be-a-merchant-bg.png')] bg-no-repeat bg-[#03373d] p-20 rounded-4xl mb-12">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={image}
      className="max-w-sm"
    />
    <div>
      <h1 className="text-[40px] font-extrabold text-white">Merchant and Customer Satisfaction is Our First Priority</h1>
      <p className="py-6 text-[16px] text-[#DADADA]">
We offer the lowest delivery charge with the highest value along with 100% safety of your product. Pathao courier delivers your parcels in every corner of Bangladesh right on time.
      </p>
      <button className="btn btn-secondary text-xl font-bold text-[#1F1F1F] rounded-full mr-6">Become A Marchent</button>
      <button className="btn text-xl btn-outline text-secondary rounded-full">Earn with ProFast Courier</button>
    </div>
  </div>
</div>
    );
};

export default BeMarchent;