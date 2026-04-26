import React from 'react';
import { Wallet, HandIcon, Home, BookOpen } from 'lucide-react';

const UseCasesSection = () => {
  return (
    <section className="bg-[#111] text-white py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Use <span className="text-[#CAFF33]">Cases</span>
          </h2>
          <p className="text-gray-400 max-w-2xl">
            At YourBank, we cater to the diverse needs of individuals and businesses alike, offering a wide range of financial solutions.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 relative bg-[#1c1c1c] p-10 rounded-[2.5rem] border border-white/5">
            <div className="absolute inset-0 opacity-10 pointer-events-none rounded-[2.5rem]" 
                 style={{ backgroundImage: 'radial-gradient(#CAFF33 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <div className="bg-[#111] border border-white/5 p-8 rounded-2xl flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(202,255,51,0.1)]">
                  <Wallet size={24} className="text-[#CAFF33]" />
                </div>
                <p className="text-sm font-medium">Managing Personal Finances</p>
              </div>
              <div className="bg-[#111] border border-white/5 p-8 rounded-2xl flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(202,255,51,0.1)]">
                  <HandIcon size={24} className="text-[#CAFF33]" />
                </div>
                <p className="text-sm font-medium">Saving for the Future</p>
              </div>
              <div className="bg-[#111] border border-white/5 p-8 rounded-2xl flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(202,255,51,0.1)]">
                  <Home size={24} className="text-[#CAFF33]" />
                </div>
                <p className="text-sm font-medium">Homeownership</p>
              </div>
              <div className="bg-[#111] border border-white/5 p-8 rounded-2xl flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-[#1a1a1a] border border-[#CAFF33]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(202,255,51,0.1)]">
                  <BookOpen size={24} className="text-[#CAFF33]" />
                </div>
                <p className="text-sm font-medium">Education Funding</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 space-y-10">
            <div>
              <h3 className="text-2xl font-bold mb-4">For Individuals</h3>
              <p className="text-gray-400 leading-relaxed">
                For individuals, our mortgage services pave the way to homeownership, and our flexible personal loans provide vital support during various life milestones. We also prioritize retirement planning, ensuring a financially secure future for our customers.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
              <div className="space-y-2">
                <span className="text-5xl font-bold text-[#CAFF33]">78%</span>
                <p className="text-sm text-gray-500">Secure Retirement Planning</p>
              </div>
              <div className="space-y-2 border-l border-white/10 md:pl-8">
                <span className="text-5xl font-bold text-[#CAFF33]">63%</span>
                <p className="text-sm text-gray-500">Manageable Debt Consolidation</p>
              </div>
              <div className="space-y-2 border-l border-white/10 md:pl-8">
                <span className="text-5xl font-bold text-[#CAFF33]">91%</span>
                <p className="text-sm text-gray-500">Reducing financial burdens</p>
              </div>
            </div>
            <button className="bg-[#1c1c1c] border border-white/10 text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-[#262626] transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;