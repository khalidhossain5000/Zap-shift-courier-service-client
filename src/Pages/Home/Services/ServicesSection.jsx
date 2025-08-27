import React from 'react';
import { services } from './ServiceData';
import ServiceCard from './ServiceCard';

const ServicesSection = () => {
    return (
        <div className="px-4 py-16 bg-[#03373D] rounded-2xl">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-[40px] font-extrabold text-white mb-4">Our Services</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <ServiceCard
            key={index}
            service={service}
            />
          ))}
        </div>
      </div>
    </div>
    );
};

export default ServicesSection;