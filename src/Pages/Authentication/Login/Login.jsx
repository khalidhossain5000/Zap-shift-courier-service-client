import React from "react";
import ProFastLogo from "../../../Shared/Logo/ProFastLogo";
import { Link } from "react-router";
import img from "../../../assets/authImage.png"
import SocialLogin from "../SocialLogin/SocialLogin";
import useAuth from "../../../hooks/useAuth";
import { useForm } from "react-hook-form";
const Login = () => {
    const {register,handleSubmit}=useForm()
    const {loginUser}=useAuth()
    const handleLogin=data=>{
    const {email,password}=data;
    console.log(data);
    loginUser(email,password)
    .then(result=>{
        alert("Log in success ")
        console.log(result);
    })
    .catch(error=>{
        console.log(error);
    })
    }
  return (
    <div className="flex bg-white ">
      <div className="frm flex-1">
        <ProFastLogo />
        <h2 className="text-[42px] text-black font-extrabold">Welcome Back</h2>
        <h5 className="text-black">Login with Profast</h5>
        <div className="frm">
          <form onSubmit={handleSubmit(handleLogin)}>
            <fieldset className="fieldset">
              

              <label className="label">Email</label>
              <input {...register('email')} type="email" className="input" placeholder="Email" />

              <label className="label">Password</label>
              <input {...register('password')} type="password" className="input" placeholder="Password" />

                <Link className="text-[#71717a] underline text-[16px]" to=''>Forget Password?</Link>
              <button className="btn btn-secondary text-black mt-4">Login</button>
            </fieldset>
            <p className="text-[#71717a] text-[16px]">Don’t have any account? <Link to='/register' className="text-secondary"> Register</Link></p>
          </form>
          <SocialLogin/>
        </div>
      </div>
      <div className="image flex-1 bg-[#fafdf0]">
        <img src={img} alt="" />
      </div>
    </div>
  );
};

export default Login;
