import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

const FAQSection = () => {
  return (
    <section className="bg-[#111] text-white py-24 px-6 md:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-[#CAFF33]">Frequently</span> Asked Questions
          </h2>
          <p className="text-gray-400">
            Still you have any questions? Contact our Team via support@yourbank.com
          </p>
        </div>
        <div className="mb-12">
          <Swiper
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
            }}
            className="cursor-grab active:cursor-grabbing"
          >
            <SwiperSlide>
              <div className="bg-[#1c1c1c] border border-white/5 p-10 rounded-2xl h-full border-b-2 border-b-[#CAFF33]/10">
                <h3 className="text-lg font-semibold mb-6 pb-6 border-b border-white/5">
                  How do I open an account with YourBank?
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Opening an account with YourBank is easy. Simply visit our website and click on the 
                  "Open an Account" button. Follow the prompts, provide the required information, 
                  and complete the application process. If you have any questions or need assistance, 
                  our customer support team is available to help.
                </p>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="bg-[#1c1c1c] border border-white/5 p-10 rounded-2xl h-full border-b-2 border-b-[#CAFF33]/10">
                <h3 className="text-lg font-semibold mb-6 pb-6 border-b border-white/5">
                  What documents do I need to provide to apply for a loan?
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  The documents required for a loan application may vary depending on the type of loan you are applying for. 
                  Generally, you will need to provide identification documents (such as a passport or driver's license), 
                  proof of income (such as pay stubs or tax returns), and information about the collateral (if applicable).
                </p>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="bg-[#1c1c1c] border border-white/5 p-10 rounded-2xl h-full border-b-2 border-b-[#CAFF33]/10">
                <h3 className="text-lg font-semibold mb-6 pb-6 border-b border-white/5">
                  How can I access my accounts online?
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Accessing your accounts online is simple and secure. Visit our website and click on the "Login" button. 
                  Enter your username and password to access your accounts. If you haven't registered for online banking, 
                  click on the "Enroll Now" button and follow the registration process.
                </p>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="bg-[#1c1c1c] border border-white/5 p-10 rounded-2xl h-full border-b-2 border-b-[#CAFF33]/10">
                <h3 className="text-lg font-semibold mb-6 pb-6 border-b border-white/5">
                  Are my transactions and personal information secure?
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  At YourBank, we prioritize the security of your transactions and personal information. We employ 
                  industry-leading encryption and multi-factor authentication to ensure that your data is protected. 
                  Additionally, we regularly update our security measures to stay ahead of emerging threats.
                </p>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
        <div className="flex justify-center">
          <button className="flex items-center gap-2 bg-[#1c1c1c] border border-white/10 px-6 py-3 rounded-full text-sm hover:bg-[#262626] transition-colors">
            Load All FAQ's <ChevronDown size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;