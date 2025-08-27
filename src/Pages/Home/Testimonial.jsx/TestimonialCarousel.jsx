import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import quote from "../../../assets/quote-i.png"
// Sample testimonials
const testimonials = [
  {
    quote:
      "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
    name: "Awlad Hossin",
    role: "Senior Product Designer",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    quote:
      "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
    name: "Rasel Ahamed",
    role: "CTO",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    quote:
      "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
    name: "Nasir Uddin",
    role: "CEO",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
  },  {
    quote:
      "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
    name: "Nasir Uddin",
    role: "CEO",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
  },  {
    quote:
      "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
    name: "Nasir Uddin",
    role: "CEO",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
  },
];

const TestimonialCarousel = () => {
  return (
    <div className="py-12 px-4 md:px-20 ">
      <Swiper
        modules={[Navigation, Pagination]}
        slidesPerView={1.2}
        spaceBetween={30}
        centeredSlides={true}
        loop={true}
        initialSlide={1}
        
        navigation
        pagination={{ clickable: true }}
        className="!overflow-visible"
        breakpoints={{
          768: {
            slidesPerView: 2.5,
          },
        }}
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            {({ isActive }) => (
              <div
                className={`transition-all duration-300 rounded-2xl p-6 md:p-8 ${
                  isActive
                    ? "bg-white shadow-md scale-100 opacity-100"
                    : "bg-white scale-90 opacity-50"
                }`}
              >
                <div className="flex items-center gap-1 mb-6">
                                    <img src={quote} alt="" />
                <img src={quote} alt="" />
                </div>
                <p className="text-gray-700 text-base mb-6">{item.quote}</p>
                <hr className="border-dashed border-[#007373] mb-4" />
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <h4 className="text-[#003333] font-bold">{item.name}</h4>
                    <p className="text-gray-500 text-sm">{item.role}</p>
                  </div>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialCarousel;
