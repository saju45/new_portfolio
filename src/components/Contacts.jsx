import React from "react";
import SectionHeader from "./SectionHeader";

const Contacts = () => {
  return (
    <section id="contacts" className="py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeader title="contacts" />
        
        <div className="flex flex-col md:flex-row justify-between gap-12 mt-8">
          {/* Left: Text */}
          <div className="flex-1 max-w-lg">
            <p className="text-[#ABB2BF] leading-relaxed">
              I'm interested in freelance opportunities. However, if you have other request or question, don't hesitate to contact me
            </p>
          </div>

          {/* Right: Contact Box */}
          <div className="border border-[#ABB2BF] p-4 h-fit min-w-[250px]">
            <h3 className="text-white font-medium mb-4">Message me here</h3>
            
            <div className="flex flex-col gap-3">
              <a href="tel:01773734512" className="flex items-center gap-2 text-[#ABB2BF] hover:text-white transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08003C7.57948 2 8.00698 2.36671 8.07062 2.86175C8.16335 3.58334 8.3517 4.28188 8.62772 4.93922C8.82512 5.40938 8.70617 5.95543 8.32924 6.33235L6.87702 7.78457C8.29177 10.6385 10.6416 12.9882 13.4954 14.403L14.9476 12.9508C15.3246 12.5738 15.8706 12.4549 16.3408 12.6523C16.9981 12.9283 17.6967 13.1166 18.4182 13.2094C18.9133 13.273 19.28 13.7005 19.28 14.2V16.92Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>01773734512</span>
              </a>
              <a href="mailto:shanawajsaju@gmail.com" className="flex items-center gap-2 text-[#ABB2BF] hover:text-white transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>shanawajsaju@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
