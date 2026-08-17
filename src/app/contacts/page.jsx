import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import PageHeader from "../../components/PageHeader";
import SectionHeader from "../../components/SectionHeader";

export default function ContactsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-16 min-h-[70vh]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <PageHeader title="contacts" subtitle="Who am i?" />

          <div className="flex flex-col md:flex-row justify-between gap-12 mt-12 mb-16">
            {/* Left: Text */}
            <div className="flex-1 max-w-lg">
              <p className="text-[#ABB2BF] leading-relaxed font-medium">
                I'm interested in freelance opportunities and remote Shopify roles. However, if you have other requests or questions, don't hesitate to contact me.
              </p>
            </div>

            {/* Right: Contact Boxes */}
            <div className="flex flex-col sm:flex-row gap-4">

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

          {/* All Media Section */}
          <div>
            <SectionHeader title="all-media" />
            <div className="flex gap-6 mt-8">
              <a href="https://github.com/saju45" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[#ABB2BF] hover:text-white transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12C2 16.418 4.865 20.166 8.839 21.493C9.339 21.585 9.521 21.277 9.521 21.018C9.521 20.785 9.512 20.163 9.508 19.332C6.726 19.936 6.139 17.994 6.139 17.994C5.684 16.839 5.029 16.531 5.029 16.531C4.123 15.912 5.098 15.924 5.098 15.924C6.1 15.994 6.627 16.953 6.627 16.953C7.518 18.479 8.966 18.038 9.542 17.785C9.632 17.133 9.894 16.693 10.183 16.442C7.962 16.189 5.626 15.332 5.626 11.478C5.626 10.378 6.019 9.478 6.657 8.762C6.554 8.51 6.208 7.485 6.755 6.082C6.755 6.082 7.595 5.813 9.492 7.098C10.29 6.877 11.146 6.767 12 6.763C12.854 6.767 13.71 6.877 14.509 7.098C16.405 5.813 17.244 6.082 17.244 6.082C17.792 7.485 17.447 8.51 17.344 8.762C17.983 9.478 18.374 10.378 18.374 11.478C18.374 15.344 16.035 16.185 13.806 16.434C14.167 16.745 14.489 17.359 14.489 18.318C14.489 19.693 14.477 20.803 14.477 21.018C14.477 21.28 14.657 21.59 15.166 21.492C19.138 20.163 22 16.418 22 12C22 6.477 17.523 2 12 2Z" fill="currentColor"/>
                </svg>
                <span>@saju45</span>
              </a>
              <a href="#" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[#ABB2BF] hover:text-white transition-colors">
                <img src="/assets/Linkedin.svg" alt="Linkedin" className="w-6 h-6 object-contain" />
                <span>@saju45</span>
              </a>
              <a href="#" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[#ABB2BF] hover:text-white transition-colors">
                <img src="/assets/Telegram.svg" alt="Telegram" className="w-6 h-6 object-contain" />
                <span>@saju45</span>
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
