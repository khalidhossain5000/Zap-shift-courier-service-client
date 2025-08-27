import React from 'react';
import Accordion from './Accordion';

const Faq = () => {
    return (
        <div>
            <h1 className=' mb-9 text-primary font-extrabold text-4xl lg:text-[40px] text-center'>Frequently Asked Question (FAQ)</h1>
            <p className='text-[#606060] mb-9 text-center'>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!</p>

            <div>
                <Accordion></Accordion>
            </div>
        </div>
    );
};

export default Faq;