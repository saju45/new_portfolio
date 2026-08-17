import React from "react";
import Link from "next/link";
import SectionHeader from "./SectionHeader";
import Button from "./Button";

const About = () => {
  return (
    <section id="about-me" className="py-16 relative">
      {/* Background Decorations */}
      <img src="/assets/Rectangle 25 (1).png" alt="" className="absolute left-0 top-[50%] transform -translate-y-1/2 hidden md:block z-0" />
      <img src="/assets/Frame 31.png" alt="" className="absolute right-0 top-[60%] hidden md:block z-0" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Left: Text */}
          <div className="flex-1 space-y-6">
            <SectionHeader title="about-me" />

            <div className="text-[#ABB2BF] space-y-4">
              <p>Hello, I'm Md Saju Mia!</p>
              <p>
                I'm a results-driven React & Shopify Developer based in Dhaka, Bangladesh. I have hands-on experience building and customizing high-converting Shopify stores using Liquid, JSON templates, and Tailwind CSS.
              </p>
              <p>
                Delivering multiple live Shopify projects for real clients has been my passion. I always strive to leverage my expertise in Shopify theme development and modern frontend technologies.
              </p>
            </div>

            <Link href="/about-me">
              <Button variant="outline" className="flex items-center gap-2 border-[#C778DD] text-white hover:bg-[#C778DD]/20">
                Read more <span className="text-xl leading-none">→</span>
              </Button>
            </Link>
          </div>

          {/* Right: Image */}
          <div className="flex-1 flex justify-center md:justify-end mt-12 md:mt-0">
            <div className="relative w-fit">
              {/* Dots top left */}
              <img src="/assets/Dots.png" alt="" className="absolute top-[8%] left-[5%] w-[64px] h-[64px] z-20" />
              
              {/* Dots middle right */}
              <img src="/assets/Dots.png" alt="" className="absolute top-[55%] right-[15%] w-[64px] h-[64px] z-20" />

              {/* Main Image */}
              <img src="/assets/Image (1).png" alt="About Me" className="relative z-10 max-w-[280px] md:max-w-[340px] h-auto object-contain" />
              
              {/* Horizontal line at bottom */}
              <div className="absolute bottom-0 left-[20%] right-[0%] h-[1px] bg-[#C778DD] z-20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
