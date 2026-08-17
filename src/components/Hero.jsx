import React from "react";
import Button from "./Button";

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-16 relative">


      <div className="max-w-5xl mx-auto px-4 md:pl-16 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
        
        {/* Left Side: Text */}
        <div className="flex-1 space-y-6">
          <h1 className="text-[32px] font-semibold leading-tight text-white">
            Saju Mia is a <span className="text-[#C778DD]">React Developer</span> and <span className="text-[#C778DD]">Shopify Developer</span>
          </h1>
          <p className="text-[#ABB2BF] text-base leading-relaxed max-w-md">
            Results-driven developer with hands-on experience building high-converting Shopify stores and modern frontend interfaces.
          </p>
          <Button>Contact me!!</Button>
        </div>

        {/* Right Side: Image and Decorations */}
        <div className="flex-1 relative flex justify-center md:justify-end w-full">
          <div className="relative inline-block w-full max-w-[457px] mx-auto md:mx-0">
            {/* Logo Outline */}
            <img src="/assets/logo.png" alt="" className="absolute top-[21.7%] -left-[2.6%] md:top-[84px] md:-left-[12px] z-0 w-[34%] md:w-[155px] md:h-[155px] object-contain" />
            
            {/* Main Image */}
            <img src="/assets/Image.png" alt="Saju Mia" className="relative z-10 w-full object-contain" />
            
            {/* Dots */}
            <img src="/assets/Dots.png" alt="" className="absolute top-[63.7%] left-[78%] md:top-[246px] md:left-[357px] z-20 w-[18.3%] md:w-[84px] md:h-[84px] object-contain" />
            
            {/* Badge */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 z-30 bg-[#282C33] border border-[#ABB2BF] px-3 py-2 md:px-4 flex items-center gap-2 w-max max-w-[95%] md:max-w-none">
              <div className="w-3 h-3 md:w-4 md:h-4 bg-[#C778DD] flex-shrink-0"></div>
              <span className="text-[#ABB2BF] text-[11px] sm:text-xs md:text-sm font-medium whitespace-normal md:whitespace-nowrap text-center">
                Currently working as a <span className="text-white font-bold">Shopify Developer</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
