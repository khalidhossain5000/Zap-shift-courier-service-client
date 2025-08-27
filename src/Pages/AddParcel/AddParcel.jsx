import React from "react";
import AddParcelForm from "./AddParcelForm";
import { useLoaderData } from "react-router";

const AddParcel = () => {
  const serviceCenter=useLoaderData()
  return (
    <div className="mt-8 bg-white rounded-2xl py-20 px-[100px] mb-56">
      <h1 className="text-primary font-extrabold text-4xl  md:text-[56px] mb-12">
        Add Parcel
      </h1>
      <div className="frm border-t-2 border-t-gray-200">
        <AddParcelForm serviceCenter={serviceCenter}></AddParcelForm>
      </div>
    </div>
  );
};

export default AddParcel;
