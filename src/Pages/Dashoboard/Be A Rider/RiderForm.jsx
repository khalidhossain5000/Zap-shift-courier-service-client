import React from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const RiderForm = ({ serviceCenter }) => {
  const {
    watch,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const uniqueRegions = [...new Set(serviceCenter.map((w) => w.region))];

  const riderRegion = watch("riderWireHouse");

  // Get districts by region
  const getDistrictsByRegion = (region) =>
    serviceCenter.filter((w) => w.region === region).map((w) => w.district);

  const onSubmit = (data) => {
    

    const riderData = {
      ...data,
      name: user?.displayName || "",
      email: user?.email || "",
      status: "pending",
      created_at: new Date().toISOString(),
    };

    axiosSecure.post("/riders", riderData).then((res) => {
      if (res.data.insertedId) {
        Swal.fire({
          icon: "success",
          title: "Application Submitted!",
          text: "Your application is pending approval.",
        });
      }
    });
    console.log("Rider Application:", riderData);
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* name and age field here */}
        <div className="flex items-center gap-6 py-6">
          <label className="flex-1 label flex flex-col items-start">
            <span className="font-medium text-[14px] text-[#0F172A]">
              Your Name
            </span>
            <input
              className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-0 w-full placeholder:text-slate-400 font-medium"
              type="text"
              placeholder="Your Name"
              {...register("name")}
              defaultValue={user?.displayName}
              readOnly
            />
          </label>

          <label className="label  flex flex-col items-start">
            <span className="font-medium text-[14px] text-[#0F172A]">
              Parcel Age
            </span>
            <input
              className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-0 w-full placeholder:text-slate-400 font-medium"
              type="number"
              placeholder="Your age"
              {...register("riderAge")}
            />
          </label>
        </div>
        {/* email and regiion field here */}
        <div className="flex items-center gap-6 py-6">
          <label className="label flex flex-col items-start">
            <span className="font-medium text-[14px] text-[#0F172A]">
              Your Email
            </span>
            <input
              className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-0 w-full placeholder:text-slate-400 font-medium"
              type="email"
              placeholder="Enter Email"
              {...register("riderEmail")}
              defaultValue={user?.email}
              readOnly
            />
          </label>

          <div>
            <label
              className="font-medium text-[14px] text-[#0F172A] flex flex-col items-start"
              htmlFor="senderServiceCenter"
            >
              Sender Pickup Wire house
            </label>
            <select
              id="riderServiceCenter"
              {...register("riderWireHouse", {
                required: "Sender wirehouse is required",
              })}
              className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-1 w-full placeholder:text-slate-400 font-medium"
              defaultValue=""
            >
              <option disabled value="">
                Sender Pickup Wire house
              </option>
              {uniqueRegions.map((riderRegion) => (
                <option key={riderRegion} value={riderRegion}>
                  {riderRegion}
                </option>
              ))}
            </select>
            {errors?.riderWireHouse && (
              <p className="text-red-500 text-sm mt-1">
                {errors?.riderWireHouse.message}
              </p>
            )}
          </div>
        </div>

        {/* nid and contact field here */}
        <div className="flex items-center gap-6 py-6">
          <label className="label flex flex-col items-start">
            <span className="font-medium text-[14px] text-[#0F172A]">
              Your Nid No
            </span>
            <input
              className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-0 w-full placeholder:text-slate-400 font-medium"
              type="number"
              placeholder="Nid"
              {...register("riderNid")}
            />
          </label>
          <label className="label flex flex-col items-start">
            <span className="font-medium text-[14px] text-[#0F172A]">
              Contact Number
            </span>
            <input
              type="tel"
              placeholder="Contact Number"
              {...register("riderContact")}
              className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-0 w-full placeholder:text-slate-400 font-medium"
            />
          </label>
        </div>

        <div className="which-district mx-1">
          {/* Sender Region */}
          <div className="mb-4">
            <label
              className="font-medium text-[14px] text-[#0F172A]"
              htmlFor="senderRegion"
            >
              Your Region
            </label>
            <select
              id="senderRegion"
              {...register("riderRegion", {
                required: "Rider Region is required",
              })}
              className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-1 w-full placeholder:text-slate-400 font-medium"
              defaultValue=""
            >
              <option disabled value="">
                Select Your Region
              </option>
              {getDistrictsByRegion(riderRegion).map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
            {errors.riderRegion && (
              <p className="text-red-500 text-sm mt-1">
                {errors?.riderRegion.message}
              </p>
            )}
          </div>
        </div>

        <input
          className="text-black py-2 px-4 bg-secondary rounded-sm mt-6 font-medium cursor-pointer hover:font-bold w-full"
          type="submit"
          value="Submit"
        />
      </form>
    </div>
  );
};

export default RiderForm;
