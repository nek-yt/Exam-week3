import React from 'react';
import { CheckCircle, ArrowUpRight, Plus, RefreshCw } from 'lucide-react';

const YourBank = () => {
  return (
    <div className="min-h-screen bg-[#111] text-white p-4 md:p-8 font-sans">
      <header className="flex items-center justify-between max-w-7xl mx-auto mb-16">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#CAFF33] rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-black rotate-45"></div>
          </div>
          <span className="font-bold text-xl">YourBank</span>
        </div>
        <nav className="hidden md:flex bg-[#1c1c1c] border border-white/5 rounded-full px-2 py-1">
          <button className="px-6 py-2 bg-[#262626] rounded-full text-sm">Home</button>
          <button className="px-6 py-2 text-gray-400 text-sm">Careers</button>
          <button className="px-6 py-2 text-gray-400 text-sm">About</button>
          <button className="px-6 py-2 text-gray-400 text-sm">Security</button>
        </nav>
        <div className="flex items-center gap-4">
          <button className="text-sm">Sign Up</button>
          <button className="bg-[#CAFF33] text-black px-6 py-2 rounded-full font-bold text-sm">Login</button>
        </div>
      </header>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-[#1c1c1c] border border-white/10 px-4 py-2 rounded-full text-xs mb-6">
            <CheckCircle size={14} className="text-[#CAFF33]" />
            No LLC Required, No Credit Check.
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Welcome to YourBank <br />
            Empowering Your <span className="text-[#CAFF33]">Financial Journey</span>
          </h1>
          <p className="text-gray-400 mb-8 max-w-lg">
            At YourBank, our mission is to provide comprehensive banking solutions that empower individuals and businesses.
          </p>
          <button className="bg-[#CAFF33] text-black px-8 py-4 rounded-full font-bold">
            Open Account
          </button>
        </div>
        <div className="relative">
          <ArrowUpRight className="absolute -top-20 -right-10 text-[#CAFF33] opacity-10 w-80 h-80" />
          
          <div className="bg-[#1c1c1c] border border-white/5 rounded-[2.5rem] p-8 shadow-2xl relative z-10">
            <h3 className="text-gray-500 text-sm mb-6">Your Transactions</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between bg-[#111] p-4 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="bg-[#CAFF33] p-2 rounded-full"><RefreshCw size={16} className="text-black" /></div>
                  <span className="text-sm">Joel Kenley</span>
                </div>
                <span className="font-bold">-$68.00</span>
              </div>
              <div className="flex items-center justify-between bg-[#111] p-4 rounded-2xl opacity-50">
                <div className="flex items-center gap-3">
                  <div className="bg-[#CAFF33] p-2 rounded-full"><RefreshCw size={16} className="text-black" /></div>
                  <span className="text-sm">Mark Smith</span>
                </div>
                <span className="font-bold">-$68.00</span>
              </div>
            </div>

            <div className="bg-[#111] border border-white/10 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-2">
                <div className="p-6 border-r border-white/10 text-center">
                  <p className="text-xs text-gray-500 mb-1">INR</p>
                  <p className="text-2xl font-mono">5,0000</p>
                </div>
                <div className="p-6 text-center">
                  <p className="text-xs text-gray-500 mb-1">USD</p>
                  <p className="text-2xl font-mono">12.00</p>
                </div>
              </div>
            </div>
            <button className="w-full mt-4 py-4 border border-[#CAFF33]/20 text-[#CAFF33] rounded-full text-sm font-bold">
              Exchange
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YourBank;