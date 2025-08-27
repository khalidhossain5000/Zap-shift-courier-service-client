import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const AddParcelForm = ({ serviceCenter }) => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const generateTrackingID = () => {
    const date = new Date();
    const datePart = date.toISOString().split("T")[0].replace(/-/g, "");
    const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
    return `PCL-${datePart}-${rand}`;
  };

  const {
    register,
    watch,
    formState: { errors },
    handleSubmit,
  } = useForm();
  const parcelType = watch("type");
  const senderRegion = watch("senderWireHouse");
  const receiverRegion = watch("receiverWireHouse");

  
  const uniqueRegions = [...new Set(serviceCenter.map((w) => w.region))]; //DID NOT UNDERSTAND THIS PART---(WIREHOUSE)

  // Get districts by region
  const getDistrictsByRegion = (region) =>
    serviceCenter.filter((w) => w.region === region).map((w) => w.district);

  //THIS IS TEST PART STARTING


  //THIS IS TEST PART ENDING


  const onSubmit = (data) => {
    const weight = parseFloat(data.weight) || 0;
    const isSameDistrict = data.sender_center === data.receiver_center;

    let baseCost = 0;
    let extraCost = 0;
    let breakdown = "";

    if (data.type === "document") {
      baseCost = isSameDistrict ? 60 : 80;
      breakdown = `Document delivery ${
        isSameDistrict ? "within" : "outside"
      } the district.`;
    } else {
      if (weight <= 3) {
        baseCost = isSameDistrict ? 110 : 150;
        breakdown = `Non-document up to 3kg ${
          isSameDistrict ? "within" : "outside"
        } the district.`;
      } else {
        const extraKg = weight - 3;
        const perKgCharge = extraKg * 40;
        const districtExtra = isSameDistrict ? 0 : 40;
        baseCost = isSameDistrict ? 110 : 150;
        extraCost = perKgCharge + districtExtra;

        breakdown = `
        Non-document over 3kg ${
          isSameDistrict ? "within" : "outside"
        } the district.<br/>
        Extra charge: ৳40 x ${extraKg.toFixed(1)}kg = ৳${perKgCharge}<br/>
        ${districtExtra ? "+ ৳40 extra for outside district delivery" : ""}
      `;
      }
    }

    const totalCost = baseCost + extraCost;

    Swal.fire({
      title: "Delivery Cost Breakdown",
      icon: "info",
      html: `
      <div class="text-left text-base space-y-2">
        <p><strong>Parcel Type:</strong> ${data.type}</p>
        <p><strong>Weight:</strong> ${weight} kg</p>
        <p><strong>Delivery Zone:</strong> ${
          isSameDistrict ? "Within Same District" : "Outside District"
        }</p>
        <hr class="my-2"/>
        <p><strong>Base Cost:</strong> ৳${baseCost}</p>
        ${
          extraCost > 0
            ? `<p><strong>Extra Charges:</strong> ৳${extraCost}</p>`
            : ""
        }
        <div class="text-gray-500 text-sm">${breakdown}</div>
        <hr class="my-2"/>
        <p class="text-xl font-bold text-green-600">Total Cost: ৳${totalCost}</p>
      </div>
    `,
      showDenyButton: true,
      confirmButtonText: "💳 Proceed to Payment",
      denyButtonText: "✏️ Continue Editing",
      confirmButtonColor: "#16a34a",
      denyButtonColor: "#d3d3d3",
      customClass: {
        popup: "rounded-xl shadow-md px-6 py-6",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        const parcelData = {
          ...data,
          cost: totalCost,
          created_by: user.email,
          payment_status: "unpaid",
          delivery_status: "not_collected",
          creation_date: new Date().toISOString(),
          tracking_id: generateTrackingID(),
        };

        //DATA SAVING TO SERVER AND DB START
        axiosSecure.post("/parcels", parcelData).then((res) => {
          if (res.data.insertedId) {
            // TODO: redirect to a payment page
            Swal.fire({
              title: "Redirecting...",
              text: "Proceeding to payment gateway.",
              icon: "success",
              timer: 1500,
              showConfirmButton: false,
            });
            toast.success("Booking confirmed! Proceed to payment.");
          }
        });
        //DATA SAVING TO SERVER AND DB ENDS


        // console.log("Ready for payment:", parcelData);
      }
    });
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Sender Region */}
              
        {/* document and non document radion section */}
        <div>
          <h1 className="text-3xl font-extrabold text-primary py-8">
            Enter your parcel details
          </h1>
          <div className="flex items-center gap-4">
            <label className="label cursor-pointer">
              <input
                type="radio"
                value="document"
                {...register("type", { required: true })}
                className="radio ml-2 bg-transparent hidden peer"
              />
              <span className="w-5 h-5 rounded-full border-5 border-[#e2e2e2] peer-checked:border-[#0ab010]"></span>
              <span className="text-primary text-[16px] font-semibold">
                Document
              </span>
            </label>

            <label className="label cursor-pointer">
              <input
                type="radio"
                value="nonDocument"
                {...register("type", { required: true })}
                className="radio ml-2 hidden peer"
              />
              <span className="w-5 h-5 rounded-full border-5 border-[#e2e2e2] peer-checked:border-[#0ab010]"></span>

              <span className="text-primary text-[16px] font-semibold">
                Non-Document
              </span>
            </label>
          </div>
          {errors.type && (
            <p className="text-red-500 text-sm mt-1">
              Parcel type is required.
            </p>
          )}
        </div>
        {/* parcel name and weight filed */}

        <div className="flex items-center gap-5 py-8">
          <div className="flex-1">
            <label className="label">
              <span className="font-medium text-[14px] text-[#0F172A]">
                Parcel Name
              </span>
            </label>
            <input
              type="text"
              placeholder="Enter parcel Name"
              {...register("title", { required: "Parcel Title is required" })}
              className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-0 w-full placeholder:text-slate-400 font-medium"
            />
            {errors?.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Parcel Weight (if non-document) */}
          {parcelType === "nonDocument" && (
            <div className="flex-1">
              <label className="label">
                <span className="font-medium text-[14px] text-[#0F172A]">
                  Parcel Weight (kg)
                </span>
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="Enter parcel weight"
                {...register("weight")}
                className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-0 w-full placeholder:text-slate-400 font-medium"
              />
            </div>
          )}
        </div>

        {/* sender details and reciever details filed are here */}
        <div className="max-w-6xl mx-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Sender Info start*/}
            <div>
              <h3 className="text-xl font-extrabold text-primary mb-8">
                Sender Details
              </h3>
              {/* NAME AND WIREHOUSE PICKUP OPTIONS */}
              <div className="flex items-center gap-3">
                {/* Sender Name */}
                <div className="mb-4 flex-1">
                  <label
                    className="font-medium text-[14px] text-[#0F172A]"
                    htmlFor="senderName"
                  >
                    Sender Name
                  </label>
                  <input
                    id="senderName"
                    type="text"
                    {...register("senderName", { required: true })}
                    className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-0 w-full placeholder:text-slate-400 font-medium"
                  />
                  {errors?.senderName && (
                    <p className="text-red-500 text-sm mt-1">
                      Sender name is required.
                    </p>
                  )}
                </div>
                {/* Sender wirehouse  Center */}
                <div className="mb-4 flex-1">
                  <label
                    className="font-medium text-[14px] text-[#0F172A]"
                    htmlFor="senderServiceCenter"
                  >
                    Sender Pickup Wire house
                  </label>
                  <select
                    id="senderServiceCenter"
                    {...register("senderWireHouse", {
                      required: "Sender wirehouse is required",
                    })}
                    className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-1 w-full placeholder:text-slate-400 font-medium"
                    defaultValue=""
                  >
                    <option disabled value="">
                      Sender Pickup Wire house
                    </option>
                    {uniqueRegions.map((senderRegion) => (
                      <option key={senderRegion} value={senderRegion}>
                        {senderRegion}
                      </option>
                    ))}
                  </select>
                  {errors?.senderServiceCenter && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors?.senderServiceCenter.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Sender Address */}
                <div className="mb-4 flex-1">
                  <label
                    className="font-medium text-[14px] text-[#0F172A]"
                    htmlFor="senderAddress"
                  >
                    Address
                  </label>
                  <input
                    id="senderAddress"
                    type="text"
                    placeholder="Enter Sender address"
                    {...register("senderAddress", {
                      required: "Sender Address is required",
                    })}
                    className={`bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-1 w-full placeholder:text-slate-400 font-medium ${
                      errors?.senderAddress ? "border-red-500" : ""
                    }`}
                  />
                  {errors?.senderAddress && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors?.senderAddress.message}
                    </p>
                  )}
                </div>
                {/* Sender Contact */}
                <div className="mb-4 flex-1">
                  <label
                    className="font-medium text-[14px] text-[#0F172A]"
                    htmlFor="senderContact"
                  >
                    Reciver Contact
                  </label>
                  <input
                    id="senderContact"
                    type="tel"
                    placeholder="Enter contact number"
                    {...register("reciverContact", {
                      required: "Contact is required",
                      pattern: {
                        value: /^[0-9]{7,15}$/,
                        message: "Invalid phone number",
                      },
                    })}
                    className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-1 w-full placeholder:text-slate-400 font-medium"
                  />
                  {errors.senderContact && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors?.senderContact.message}
                    </p>
                  )}
                </div>
              </div>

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
                  {...register("senderRegion", {
                    required: "Sender Region is required",
                  })}
                  className="bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-1 w-full placeholder:text-slate-400 font-medium"
                  defaultValue=""
                >
                  <option disabled value="">
                    Select Your Region
                  </option>
                  {getDistrictsByRegion(senderRegion).map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
                {errors.senderRegion && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors?.senderRegion.message}
                  </p>
                )}
              </div>

              {/* Pickup Instruction */}
              <div className="mb-4">
                <label
                  className="font-medium text-[14px] text-[#0F172A]"
                  htmlFor="pickUpInstruction"
                >
                  Pick up Instruction
                </label>
                <textarea
                  id="pickUpInstruction"
                  placeholder="Enter PickUp instruction"
                  {...register("pickUpInstruction", {
                    required: "pickUp instruction is required",
                  })}
                  className="textarea textarea-bordered w-full"
                  rows={2}
                />
                {errors.pickUpInstruction && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors?.pickUpInstruction.message}
                  </p>
                )}
              </div>
            </div>

            {/* RECIEVER INFO START HERE  */}
            <div>
              <h3 className="text-xl font-extrabold text-primary mb-8">
                Reciever Details
              </h3>

              <div className="flex items-center gap-3">
                {/* Receiver Name */}
                <div className="mb-4 flex-1">
                  <label
                    className="font-medium text-[14px] text-[#0F172A]"
                    htmlFor="receiverName"
                  >
                    Receiver Name
                  </label>
                  <input
                    id="receiverName"
                    type="text"
                    placeholder="Enter receiver name"
                    {...register("receiverName", {
                      required: "Receiver name is required",
                    })}
                    className={`bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-1 w-full placeholder:text-slate-400 font-medium ${
                      errors?.receiverName ? "border-red-500" : ""
                    }`}
                  />
                  {errors.receiverName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors?.receiverName.message}
                    </p>
                  )}
                </div>

                {/* Receiver Delivery Wire house */}
                <div className="mb-4 flex-1">
                  <label
                    className="font-medium text-[14px] text-[#0F172A]"
                    htmlFor="receiverServiceCenter"
                  >
                    Receiver Delivery Wire house
                  </label>
                  <select
                    id="receiverServiceCenter"
                    {...register("receiverWireHouse", {
                      required: "Receiver Delivery Wire house is required",
                    })}
                    className="select select-bordered w-full"
                    defaultValue=""
                  >
                    <option disabled value="">
                      Receiver Delivery Wire house
                    </option>
                    {uniqueRegions.map((region) => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                  {errors?.receiverServiceCenter && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.receiverServiceCenter.message}
                    </p>
                  )}
                </div>
              </div>
              {/* ADDRESS AND CONTACT CONTIANER */}
              <div className="flex items-center gap-3">
                {/* Address (Single-line input as requested) */}
                <div className="mb-4 flex-1">
                  <label
                    className="font-medium text-[14px] text-[#0F172A]"
                    htmlFor="receiverAddress"
                  >
                    Address
                  </label>
                  <input
                    id="receiverAddress"
                    type="text"
                    placeholder="Enter receiver address"
                    {...register("receiverAddress", {
                      required: "Address is required",
                    })}
                    className={`input input-bordered w-full ${
                      errors.receiverAddress ? "border-red-500" : ""
                    }`}
                  />
                  {errors.receiverAddress && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.receiverAddress.message}
                    </p>
                  )}
                </div>
                {/* Receiver Contact */}
                <div className="mb-4 flex-1">
                  <label
                    className="font-medium text-[14px] text-[#0F172A]"
                    htmlFor="receiverContact"
                  >
                    Receiver Contact
                  </label>
                  <input
                    id="receiverContact"
                    type="tel"
                    placeholder="Enter contact number"
                    {...register("receiverContact", {
                      required: "Contact is required",
                      pattern: {
                        value: /^[0-9]{7,15}$/,
                        message: "Invalid phone number",
                      },
                    })}
                    className={`bg-white border border-[#CBD5E1] pl-3 pr-14 py-2 rounded-md focus:outline-1 w-full placeholder:text-slate-400 font-medium ${
                      errors.receiverContact ? "border-red-500" : ""
                    }`}
                  />
                  {errors.receiverContact && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.receiverContact.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Region */}
              <div className="mb-4">
                <label
                  className="font-medium text-[14px] text-[#0F172A]"
                  htmlFor="receiverRegion"
                >
                  Reciever Region
                </label>
                <select
                  id="receiverRegion"
                  {...register("receiverRegion", {
                    required: "Region is required",
                  })}
                  className="select select-bordered w-full"
                  defaultValue=""
                >
                  <option disabled value="">
                    Select Region
                  </option>
                  {getDistrictsByRegion(receiverRegion).map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
                {errors.receiverRegion && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.receiverRegion.message}
                  </p>
                )}
              </div>

              {/* Delivery Instruction */}
              <div className="mb-4">
                <label
                  className="font-medium text-[14px] text-[#0F172A]"
                  htmlFor="deliveryInstruction"
                >
                  Delivery Instruction
                </label>
                <textarea
                  id="DeliveryInstruction"
                  placeholder="Enter Delivery instruction"
                  {...register("deliveryInstruction", {
                    required: "Delivery instruction is required",
                  })}
                  className="textarea textarea-bordered w-full"
                  rows={2}
                />
                {errors.deliveryInstruction && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.deliveryInstruction.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
        <p className="text-black">* PickUp Time 4pm-7pm Approx.</p>
        <input
          className="text-black py-2 px-4 bg-secondary rounded-sm mt-9 lg:mt-14 font-medium cursor-pointer hover:font-bold"
          type="submit"
          value="Proceed to Confirm Booking"
        />
      </form>
    </div>
  );
};

export default AddParcelForm;
