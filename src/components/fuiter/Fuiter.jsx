import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const FeaturesSection = () => {
  return (
    <section className="bg-[#111] text-white py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Our <span className="text-[#CAFF33]">Features</span>
          </h2>
          <p className="text-gray-400 max-w-3xl">
            Experience a host of powerful features at YourBank, including seamless online banking, 
            secure transactions, and personalized financial insights, all designed to enhance your banking experience.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/4 bg-[#1c1c1c] p-6 rounded-2xl border border-white/5 h-fit space-y-4">
            <button className="w-full text-left px-6 py-4 rounded-full bg-[#111] text-[#CAFF33] border border-[#CAFF33]/20 text-sm font-medium transition-all">
              Online Banking
            </button>
            <button className="w-full text-left px-6 py-4 rounded-full text-white hover:bg-[#262626] text-sm font-medium transition-all">
              Financial Tools
            </button>
            <button className="w-full text-left px-6 py-4 rounded-full text-white hover:bg-[#262626] text-sm font-medium transition-all">
              Customer Support
            </button>
          </div>
          <div className="lg:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#1c1c1c] border border-white/5 p-10 rounded-2xl flex flex-col justify-between group hover:border-[#CAFF33]/30 transition-all">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-semibold">24/7 Account Access</h3>
                <ArrowUpRight size={20} className="text-[#CAFF33] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Enjoy the convenience of accessing your accounts anytime, anywhere through our secure online banking platform. 
                Check balances, transfer funds, and pay bills with ease.
              </p>
            </div>
            <div className="bg-[#1c1c1c] border border-white/5 p-10 rounded-2xl flex flex-col justify-between group hover:border-[#CAFF33]/30 transition-all">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-semibold">Mobile Banking App</h3>
                <ArrowUpRight size={20} className="text-[#CAFF33] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Stay connected to your finances on the go with our user-friendly mobile banking app. 
                Easily manage your accounts, deposit checks, and make payments from your smartphone or tablet.
              </p>
            </div>
            <div className="bg-[#1c1c1c] border border-white/5 p-10 rounded-2xl flex flex-col justify-between group hover:border-[#CAFF33]/30 transition-all">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-semibold">Secure Transactions</h3>
                <ArrowUpRight size={20} className="text-[#CAFF33] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Rest assured knowing that your transactions are protected by industry-leading security measures. 
                We employ encryption and multi-factor authentication to safeguard your financial information.
              </p>
            </div>
            <div className="bg-[#1c1c1c] border border-white/5 p-10 rounded-2xl flex flex-col justify-between group hover:border-[#CAFF33]/30 transition-all">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-semibold">Bill Pay and Transfers</h3>
                <ArrowUpRight size={20} className="text-[#CAFF33] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Save time and avoid late fees with our convenient bill pay service. Set up recurring payments 
                or make one-time transfers between your accounts with just a few clicks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;