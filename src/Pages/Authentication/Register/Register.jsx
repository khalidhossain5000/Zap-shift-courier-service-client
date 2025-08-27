import React from "react";
import ProFastLogo from "../../../Shared/Logo/ProFastLogo";
import { Link } from "react-router";
import img from "../../../assets/authImage.png";
import SocialLogin from "../SocialLogin/SocialLogin";
import {  FaUser, FaUserAlt, FaUserCircle } from "react-icons/fa";
import { FiUpload } from "react-icons/fi";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import axios from "axios";
import useAxios from "../../../hooks/useAxios";


const Register = () => {
    const {register,handleSubmit}=useForm()
    const {createUser,updateUserProfile,setUser}=useAuth()
    const axiosInstance=useAxios()

    const handleCreateUser=async (data)=>{

      // console.log('this is data',data);
      const image=data?.userImage[0]
      const imageFormData=new FormData()
      
      imageFormData.append("image",image)
   
      const imgbbData=await axios.post(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_Imgbb_Api}`,imageFormData)



      const imageUrl=imgbbData?.data?.data.display_url

      
      const {email,password,name}=data

      
        createUser(email,password)

        .then(async (result)=>{
            alert("User created")
            //updaing user data in mongo db database ------->
            const user=result?.user;
            const userInfo={
              email:user?.email,
              role:'user',
              created_At:new Date().toISOString(),
              last_log_in:new Date().toISOString()

            }

            const userRes=await axiosInstance.post('/users',userInfo).then((res)=>{
              console.log(res,"inside userRes post method in axios");
            })

            console.log(userRes.data,userRes);
            //updating user in the firebase profiel

            updateUserProfile({displayName:name,photoURL:imageUrl})
            .then(()=>{
              setUser({...user,displayName:name,photoURL:imageUrl})
            })
            console.log(user);
        })
        .catch(error=>{
            console.log(error);
        })
    }   
  return (
    <div className="flex bg-white ">
      <div className="frm flex-1">
        <ProFastLogo />
        <h2 className="text-[42px] text-black font-extrabold">
          Create an Account
        </h2>
        <h5 className="text-black">Register with Profast</h5>
        <div className="frm">
          <form onSubmit={handleSubmit(handleCreateUser)}>
            <fieldset className="fieldset">
              <label className="relative w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer">
                <input {...register('userImage')} type="file" className="hidden" accept="image/*" />
                {/* User circle icon */}
                <FaUser className="text-[#bdc9cd] text-3xl" />

                {/* Upload arrow (bottom right) */}
                <div className="absolute bottom-1 right-1 bg-white p-[2px] rounded-full shadow-sm">
                  <FiUpload className="text-secondary font-bold text-lg" />
                </div>
              </label>

              <label className="label">Enter Your Name</label>
              <input {...register("name")} type="text" className="input" placeholder="Enter Name" />

              <label className="label">Email</label>
              <input {...register("email")} type="email" className="input" placeholder="Email" />             
              

              <label className="label">Password</label>
              <input {...register("password")} type="password" className="input" placeholder="Password" />

             
              <button className="btn btn-secondary text-black mt-4">
                Register
              </button>
            </fieldset>
            <p className="text-[#71717a] text-[16px]">
              Don’t have any account?{" "}
              <Link to="/login" className="text-secondary">
                {" "}
                login
              </Link>
            </p>
          </form>
          <SocialLogin />
        </div>
      </div>
      <div className="image flex-1 bg-[#fafdf0]">
        <img src={img} alt="" />
      </div>
    </div>
  );
};

export default Register;
