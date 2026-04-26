import React from 'react';
import { Briefcase, DownloadCloud, Landmark } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';

const ProductsSection = () => {
  return (
    <section className="bg-[#111] text-white py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="text-[#CAFF33]">Products</span>
            </h2>
            <p className="text-gray-400">
              Discover a range of comprehensive and customizable banking products at YourBank, 
              designed to suit your unique financial needs and aspirations.
            </p>
          </div>

          <div className="bg-[#1c1c1c] border border-white/5 p-1.5 rounded-full flex items-center">
            <button className="bg-[#CAFF33] text-black px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap">
              For Individuals
            </button>
            <button className="text-gray-400 px-6 py-2.5 rounded-full text-sm font-medium hover:text-white transition-colors whitespace-nowrap">
              For Businesses
            </button>
          </div>
        </div>

        <div className="relative">
          <Swiper
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="cursor-grab active:cursor-grabbing"
          >
            <SwiperSlide>
              <div className="flex flex-col items-center text-center px-4">
                <div className="w-16 h-16 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(202,255,51,0.1)]">
                  <Briefcase size={28} className="text-[#CAFF33]" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Checking Accounts</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Enjoy easy and convenient access to your funds with our range of checking account options. 
                  Benefit from features such as online and mobile banking, debit cards, and free ATM access.
                </p>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="flex flex-col items-center text-center px-4 md:border-x md:border-white/10">
                <div className="w-16 h-16 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(202,255,51,0.1)]">
                  <DownloadCloud size={28} className="text-[#CAFF33]" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Savings Accounts</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Build your savings with our competitive interest rates and flexible savings account options. 
                  Whether you're saving for a specific goal or want to grow your wealth over time, we have the right account for you.
                </p>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="flex flex-col items-center text-center px-4">
                <div className="w-16 h-16 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(202,255,51,0.1)]">
                  <Landmark size={28} className="text-[#CAFF33]" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Loans and Mortgages</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Realize your dreams with our flexible loan and mortgage options. From personal loans to home mortgages, 
                  our experienced loan officers are here to guide you through the application process and help you secure the funds you need.
                </p>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="flex flex-col items-center text-center px-4">
                <div className="w-16 h-16 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(202,255,51,0.1)]">
                  <Briefcase size={28} className="text-[#CAFF33]" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Checking Accounts</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Enjoy easy and convenient access to your funds with our range of checking account options. 
                  Benefit from features such as online and mobile banking, debit cards, and free ATM access.
                </p>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="flex flex-col items-center text-center px-4 md:border-x md:border-white/10">
                <div className="w-16 h-16 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(202,255,51,0.1)]">
                  <DownloadCloud size={28} className="text-[#CAFF33]" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Savings Accounts</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Build your savings with our competitive interest rates and flexible savings account options. 
                  Whether you're saving for a specific goal or want to grow your wealth over time, we have the right account for you.
                </p>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="flex flex-col items-center text-center px-4">
                <div className="w-16 h-16 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(202,255,51,0.1)]">
                  <Landmark size={28} className="text-[#CAFF33]" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Loans and Mortgages</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Realize your dreams with our flexible loan and mortgage options. From personal loans to home mortgages, 
                  our experienced loan officers are here to guide you through the application process and help you secure the funds you need.
                </p>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;