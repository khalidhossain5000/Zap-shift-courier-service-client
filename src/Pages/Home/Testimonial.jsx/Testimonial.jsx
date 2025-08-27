import React from 'react';
import topImg from "../../../assets/customer-top.png"
import TestimonialCarousel from './TestimonialCarousel';
const Testimonial = () => {
    return (
        <div className='py-12'>
            <img src={topImg} className='mx-auto mb-9' alt="" />
            <h1 className=' mb-9 text-primary font-extrabold text-4xl lg:text-[40px] text-center'>What our customers are sayings</h1>
            <p className='text-[#606060] mb-9 text-center'>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!</p>

            <TestimonialCarousel/>
        </div>
    );
};

export default Testimonial;