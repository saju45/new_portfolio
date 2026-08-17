import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import PageHeader from "../../components/PageHeader";
import SectionHeader from "../../components/SectionHeader";

const FunFactBox = ({ text }) => (
  <div className="border border-[#ABB2BF] p-2 text-[#ABB2BF] text-xs md:text-sm h-fit w-fit">
    {text}
  </div>
);

const SkillBox = ({ title, skills }) => (
  <div className="border border-[#ABB2BF] h-fit">
    <div className="border-b border-[#ABB2BF] p-2 text-white font-medium">
      {title}
    </div>
    <div className="p-2 text-[#ABB2BF] text-sm leading-relaxed">
      {skills}
    </div>
  </div>
);

export default function AboutMePage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-16 relative overflow-hidden">
        {/* Background Decorations */}
        <img src="/assets/Frame 28 (1).png" alt="" className="absolute left-0 top-[65%] -translate-x-1/2 hidden md:block z-0 w-[64px] object-contain opacity-70" />
        <img src="/assets/Rectangle 25.png" alt="" className="absolute right-0 top-[45%] translate-x-1/2 hidden md:block z-0 w-[80px] object-contain opacity-70" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <PageHeader title="about-me" subtitle="Who am i?" />

          {/* Intro Section */}
          <div className="flex flex-col md:flex-row gap-12 items-start mb-16">
            <div className="flex-1 text-[#ABB2BF] space-y-4 text-base leading-relaxed">
              <p>Hello, I'm Md Saju Mia!</p>
              <p>
                I'm a results-driven React & Shopify Developer based in Dhaka, Bangladesh. I have hands-on experience building and customizing high-converting Shopify stores using Liquid, JSON templates, and Tailwind CSS.
              </p>
              <p>
                Delivering multiple live Shopify projects for real clients has been my passion. I always strive to leverage my expertise in Shopify theme development and modern frontend technologies.
              </p>
            </div>

            {/* Right: Image */}
            <div className="flex-1 flex justify-center md:justify-end mt-8 md:mt-0 w-full">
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

          {/* Skills Section */}
          <div className="mb-16">
            <SectionHeader title="skills" />
            <div className="flex gap-4 flex-wrap md:flex-nowrap mt-8">
              <div className="flex flex-col gap-4 flex-1">
                <SkillBox title="Languages" skills="JavaScript (ES6+) HTML5 CSS3 Shopify Liquid" />
              </div>
              <div className="flex flex-col gap-4 flex-1">
                <SkillBox title="Frontend" skills="React.js Next.js Redux Tailwind Bootstrap Shadcn-UI" />
              </div>
              <div className="flex flex-col gap-4 flex-1">
                <SkillBox title="Shopify" skills="Custom Theme Dev Sections & Blocks App Integrations SEO" />
              </div>
              <div className="flex flex-col gap-4 flex-1">
                <SkillBox title="Backend" skills="Node.js Express.js MongoDB API Dev" />
              </div>
              <div className="flex flex-col gap-4 flex-1">
                <SkillBox title="Soft Skills" skills="Teamwork Leadership Problem Solving" />
              </div>
            </div>
          </div>

          {/* Fun Facts Section */}
          <div>
            <SectionHeader title="my-fun-facts" />
            <div className="flex flex-col md:flex-row gap-12 mt-8">
              <div className="flex-1 flex flex-wrap gap-4 content-start">
                <FunFactBox text="I live in Dhaka, Bangladesh" />
                <FunFactBox text="I am a Diploma student at Rangpur Polytechnic Institute" />
                <FunFactBox text={<span>I love building <span className="text-white">e-commerce</span> stores</span>} />
                <FunFactBox text="I completed Full-Stack Development at One Year Academy" />
                <FunFactBox text={<span>My favorite framework is <span className="text-white">React</span></span>} />
                <FunFactBox text="I am fluent in Bangla and English" />
              </div>
              
              <div className="flex-[0.4] relative flex justify-end items-center min-h-[200px]">
                <div className="relative w-[150px] h-[150px]">
                  {/* Dots top left */}
                  <div className="absolute top-0 left-0">
                    <svg width="84" height="84" viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {Array.from({ length: 4 }).map((_, i) => (
                        Array.from({ length: 4 }).map((_, j) => (
                          <circle key={`fl-${i}-${j}`} cx={j * 20 + 2} cy={i * 20 + 2} r="2" fill="#ABB2BF"/>
                        ))
                      ))}
                    </svg>
                  </div>

                  {/* Square outlines */}
                  <div className="absolute bottom-[-10px] right-[-10px]">
                    <svg width="113" height="113" viewBox="0 0 113 113" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="0.5" y="52.5" width="60" height="60" stroke="#C778DD"/>
                      <rect x="52.5" y="0.5" width="60" height="60" stroke="#C778DD"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
