import React from "react";
import agentImg from "../../../assets/agent-pending.png";
import RiderForm from "./RiderForm";
import { useLoaderData } from "react-router";
const BeARider = () => {
    const serviceCenter=useLoaderData()
  return (
    <div className="bg-white rounded-xl my-12 px-20 py-[109px]">
      <h1 className="text-primary font-extrabold text-4xl  md:text-[56px] mb-6">
        Be a Rider
      </h1>
      <p className="text-[16px] text-gray-700 max-w-7/12">
        Enjoy fast, reliable parcel delivery with real-time tracking and zero
        hassle. From personal packages to business shipments — we deliver on
        time, every time.
      </p>
      <section className="from flex items-center justify-between gap-6">
        <div className="frm flex-1">
          <h1 className="text-3xl font-extrabold text-primary py-8">
            Tell us about yourself
          </h1>
          <RiderForm serviceCenter={serviceCenter}></RiderForm>
        </div>
        <div className="img flex-1  flex justify-end">
          <img src={agentImg} alt="" />
        </div>
      </section>
    </div>
  );
};

export default BeARider;
