import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';

const Footer = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <footer className="bg-[#111] text-white py-24 px-6 md:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="text-[#CAFF33]">Testimonials</span>
            </h2>
            <p className="text-gray-400">
              Discover how YourBank has transformed lives with innovative digital solutions and personalized customer service. 
              See why our clients trust us for a secure and prosperous financial journey.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-[#1c1c1c] border border-white/5 p-1.5 rounded-full flex items-center">
              <button className="bg-[#CAFF33] text-black px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap">
                For Individuals
              </button>
              <button className="text-gray-400 px-6 py-2.5 rounded-full text-sm font-medium hover:text-white transition-colors whitespace-nowrap">
                For Businesses
              </button>
            </div>
            <div className="flex gap-3">
              <button 
                ref={prevRef}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-[#1c1c1c] text-[#CAFF33] hover:bg-[#262626] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft size={20} />
              </button>
              <button 
                ref={nextRef}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-[#1c1c1c] text-[#CAFF33] hover:bg-[#262626] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
        <div className="mb-32">
          <Swiper
            modules={[Navigation]}
            spaceBetween={32}
            slidesPerView={1}
            allowTouchMove={false}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            <SwiperSlide>
              <div className="flex flex-col items-center text-center">
                <Quote className="text-[#CAFF33] opacity-20 mb-8" size={40} fill="currentColor" />
                <p className="text-gray-300 italic mb-8 leading-relaxed">
                  "YourBank has been my trusted financial partner for years. Their personalized service and 
                  innovative digital banking solutions have made managing my finances a breeze."
                </p>
                <span className="text-[#CAFF33] font-medium">Sara T</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="flex flex-col items-center text-center">
                <Quote className="text-[#CAFF33] opacity-20 mb-8" size={40} fill="currentColor" />
                <p className="text-gray-300 italic mb-8 leading-relaxed">
                  "I recently started my own business, and YourBank has been instrumental in helping me set up 
                  my business accounts and secure the financing I needed. Their expert guidance has been invaluable."
                </p>
                <span className="text-[#CAFF33] font-medium">John D</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="flex flex-col items-center text-center">
                <Quote className="text-[#CAFF33] opacity-20 mb-8" size={40} fill="currentColor" />
                <p className="text-gray-300 italic mb-8 leading-relaxed">
                  "I love the convenience of YourBank's mobile banking app. It allows me to stay on top of my finances 
                  and make transactions on the go. The app is user-friendly and secure, giving me peace of mind."
                </p>
                <span className="text-[#CAFF33] font-medium">Emily G</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="flex flex-col items-center text-center">
                <Quote className="text-[#CAFF33] opacity-20 mb-8" size={40} fill="currentColor" />
                <p className="text-gray-300 italic mb-8 leading-relaxed">
                  "YourBank has been my trusted financial partner for years. Their personalized service and 
                  innovative digital banking solutions have made managing my finances a breeze."
                </p>
                <span className="text-[#CAFF33] font-medium">Sara T</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="flex flex-col items-center text-center">
                <Quote className="text-[#CAFF33] opacity-20 mb-8" size={40} fill="currentColor" />
                <p className="text-gray-300 italic mb-8 leading-relaxed">
                  "I recently started my own business, and YourBank has been instrumental in helping me set up 
                  my business accounts and secure the financing I needed. Their expert guidance has been invaluable."
                </p>
                <span className="text-[#CAFF33] font-medium">John D</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="flex flex-col items-center text-center">
                <Quote className="text-[#CAFF33] opacity-20 mb-8" size={40} fill="currentColor" />
                <p className="text-gray-300 italic mb-8 leading-relaxed">
                  "I love the convenience of YourBank's mobile banking app. It allows me to stay on top of my finances 
                  and make transactions on the go. The app is user-friendly and secure, giving me peace of mind."
                </p>
                <span className="text-[#CAFF33] font-medium">Emily G</span>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
        <div className="relative bg-[#1c1c1c] rounded-[2.5rem] p-10 md:p-20 overflow-hidden border border-white/5">
          <div className="absolute inset-0 opacity-20 pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#CAFF33 0.8px, transparent 0.8px)', backgroundSize: '16px 16px' }}>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#CAFF33]/5 to-transparent"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="max-w-2xl text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Start your financial journey with <span className="text-[#CAFF33]">YourBank today!</span>
              </h2>
              <p className="text-gray-400">
                Ready to take control of your finances? Join YourBank now, and let us help you achieve your 
                financial goals with our tailored solutions and exceptional customer service.
              </p>
            </div>
            <button className="bg-[#CAFF33] text-black px-10 py-4 rounded-full font-bold text-lg whitespace-nowrap hover:bg-[#d4ff5e] transition-all shadow-[0_0_20px_rgba(202,255,51,0.2)]">
              Open Account
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;