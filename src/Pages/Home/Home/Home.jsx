import React from 'react';
import Banner from '../Banner/Banner';
import HowItWorks from '../Howitworks/HowItWorks';
import ServicesSection from '../Services/ServicesSection';
import LogoMarquee from '../Logo/LogoMarquee';
import SafeDeliverySection from '../DeliveryDetails/SafeDeliverySection';
import BeMarchent from '../BeMarchent/BeMarchent';
import Testimonial from '../Testimonial.jsx/Testimonial';
import Faq from '../FAQ/Faq';

const Home = () => {
    return (
        <div>
            <Banner/>
            <HowItWorks/>
            <ServicesSection/>
            <LogoMarquee/>
            <SafeDeliverySection/>
            <BeMarchent/>
            <Testimonial/>
            <Faq/>
        </div>
    );
};

export default Home;