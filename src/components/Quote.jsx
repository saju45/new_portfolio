import React from "react";

const Quote = () => {
  return (
    <section className="py-16 relative">
      {/* Background Decoration */}
      <img src="/assets/Rectangle 25.png" alt="" className="absolute right-0 top-1/2 transform -translate-y-1/2 hidden md:block" />
      
      <div className="max-w-3xl mx-auto px-4 flex justify-center relative z-10">
        <div className="relative inline-block">
          {/* Quote mark top-left */}
          <div className="absolute -top-3 -left-2 bg-[#282C33] px-2 text-[#ABB2BF] text-2xl font-serif leading-none">
            "
          </div>
          
          <div className="border border-[#ABB2BF] p-6 pb-0">
            <h2 className="text-white text-xl md:text-2xl font-medium mb-6">
              With great power comes great electricity bill
            </h2>
          </div>
          
          {/* Author Box */}
          <div className="border border-[#ABB2BF] border-t-0 p-4 ml-auto w-max relative">
             {/* Quote mark bottom-right */}
            <div className="absolute -top-3 right-4 bg-[#282C33] px-2 text-[#ABB2BF] text-2xl font-serif leading-none">
              "
            </div>
            <p className="text-white text-lg">- Dr. Who</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quote;
