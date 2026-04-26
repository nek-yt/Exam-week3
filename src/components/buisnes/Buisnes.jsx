import React from 'react';
import { Building2, Banknote, LineChart, CreditCard } from 'lucide-react';

const BusinessSection = () => {
  return (
    <section className="bg-[#111] text-white py-24 px-6 md:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse gap-16 items-center">
        <div className="lg:w-1/2 relative bg-[#1c1c1c] p-10 rounded-[2.5rem] border border-white/5">
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none rounded-[2.5rem]" 
            style={{ backgroundImage: 'radial-gradient(#CAFF33 1px, transparent 1px)', backgroundSize: '20px 20px' }}
          ></div>

          <div className="relative z-10 grid grid-cols-2 gap-4">
            <div className="bg-[#111] border border-white/5 p-8 rounded-2xl flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(202,255,51,0.1)]">
                <Building2 size={24} className="text-[#CAFF33]" />
              </div>
              <p className="text-sm font-medium">Startups and Entrepreneurs</p>
            </div>
            <div className="bg-[#111] border border-white/5 p-8 rounded-2xl flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(202,255,51,0.1)]">
                <Banknote size={24} className="text-[#CAFF33]" />
              </div>
              <p className="text-sm font-medium">Cash Flow Management</p>
            </div>
            <div className="bg-[#111] border border-white/5 p-8 rounded-2xl flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(202,255,51,0.1)]">
                <LineChart size={24} className="text-[#CAFF33]" />
              </div>
              <p className="text-sm font-medium">Business Expansion</p>
            </div>
            <div className="bg-[#111] border border-white/5 p-8 rounded-2xl flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(202,255,51,0.1)]">
                <CreditCard size={24} className="text-[#CAFF33]" />
              </div>
              <p className="text-sm font-medium">Payment Solutions</p>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 space-y-10">
          <div>
            <h3 className="text-3xl font-bold mb-4 text-[#CAFF33]">For Business</h3>
            <p className="text-gray-400 leading-relaxed text-lg">
              For businesses, we empower growth with working capital solutions that optimize cash flow, 
              and our tailored financing options fuel business expansion. Whatever your financial aspirations, 
              YourBank is committed to providing the right tools and support to achieve them.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            <div className="space-y-2">
              <span className="text-5xl font-bold text-[#CAFF33]">65%</span>
              <p className="text-sm text-gray-500">Cash Flow Management</p>
            </div>
            <div className="space-y-2 border-l border-white/10 md:pl-8">
              <span className="text-5xl font-bold text-[#CAFF33]">70%</span>
              <p className="text-sm text-gray-500">Drive Business Expansion</p>
            </div>
            <div className="space-y-2 border-l border-white/10 md:pl-8">
              <span className="text-5xl font-bold text-[#CAFF33]">45%</span>
              <p className="text-sm text-gray-500">Streamline payroll processing</p>
            </div>
          </div>
          <button className="bg-[#1c1c1c] border border-white/10 text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-[#262626] transition-all hover:border-[#CAFF33]/50">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default BusinessSection;