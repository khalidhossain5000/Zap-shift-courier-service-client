import React, { useState } from "react";

import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useNavigate, useParams } from "react-router";
import useAuth from "../../../hooks/useAuth";
import Swal from "sweetalert2";
const PaymentForm = () => {
  const { user } = useAuth();
  const { id } = useParams();

  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState("");
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const { data: parcelInfo = {} } = useQuery({
    queryKey: ["parcels", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels/${id}`);
      return res.data;
    },
  });

  const amount = parcelInfo.cost;
  const amountInSents = amount * 100;
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) {
      return;
    }
    const card = elements.getElement(CardElement);

    if (!card) {
      return;
    }

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });
    if (error) {
      setError(error?.message);
      console.log("error", error);
    } else {
      setError("");
      console.log(paymentMethod);
    }
    //step-2 : create payment method intnet
    const res = await axiosSecure.post("/create-payment-intent", {
      amount: amountInSents,
      parcelId: id,
    });

    const result = await stripe.confirmCardPayment(res?.data?.clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
        billing_details: {
          name: "Jessny Rosen",
        },
      },
    });

    if (result.error) {
      console.log(result.error.message);
    } else {
      if (result.paymentIntent.status === "succeeded") {
        alert("payment success");
        console.log(result);
        const transactionId = result.paymentIntent.id;
        // step-4 mark parcel paid also create payment history
        const paymentData = {
          id,
          email: user?.email,
          amount,
          transactionId: transactionId,
          paymentMethod: result.paymentIntent.payment_method_types,
        };
        const paymentRes = await axiosSecure.post("/payments", paymentData);

        if (paymentRes.data.insertedId) {
          // ✅ Show SweetAlert with transaction ID
          await Swal.fire({
            icon: "success",
            title: "Payment Successful!",
            html: `<strong>Transaction ID:</strong> <code>${transactionId}</code>`,
            confirmButtonText: "Go to My Parcels",
          });

          // ✅ Redirect to /myParcels
          navigate("/dashboard/my-parcels");
        }
      }
    }

    console.log(res.data, "res fron imtent");
  };
  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-8 max-w-lg mx-auto mt-10 border border-gray-200"
      >
        <CardElement></CardElement>
        {<p className="py-3 font-bold text-red-600">{error}</p>}
        <button
          disabled={!stripe}
          className="mt-6 font-bold text-black w-full btn btn-md btn-secondary"
        >
          {`Pay $ ${amount} To Pickup Parcel`}
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
