import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-[#ABB2BF]/30 pt-8 pb-4 mt-16 bg-[#282C33]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-12">
          {/* Left */}
          <div>
            <div className="flex items-center gap-6 mb-4">
              <div className="flex items-center gap-2">
                <img src="/assets/Union.png" alt="Logo" className="w-4 h-4 object-contain" />
                <span className="font-bold text-white text-base">Saju Mia</span>
              </div>
              <span className="text-[#ABB2BF] text-sm">shanawajsaju@gmail.com</span>
            </div>
            <p className="text-white text-sm">MERN Stack & Shopify Developer</p>
          </div>

          {/* Right */}
          <div>
            <h3 className="text-white font-medium text-2xl mb-4">Media</h3>
            <div className="flex gap-4">
              {/* Github */}
              <a href="https://github.com/saju45" target="_blank" rel="noreferrer" className="text-[#ABB2BF] hover:text-white transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12C2 16.418 4.865 20.166 8.839 21.493C9.339 21.585 9.521 21.277 9.521 21.018C9.521 20.785 9.512 20.163 9.508 19.332C6.726 19.936 6.139 17.994 6.139 17.994C5.684 16.839 5.029 16.531 5.029 16.531C4.123 15.912 5.098 15.924 5.098 15.924C6.1 15.994 6.627 16.953 6.627 16.953C7.518 18.479 8.966 18.038 9.542 17.785C9.632 17.133 9.894 16.693 10.183 16.442C7.962 16.189 5.626 15.332 5.626 11.478C5.626 10.378 6.019 9.478 6.657 8.762C6.554 8.51 6.208 7.485 6.755 6.082C6.755 6.082 7.595 5.813 9.492 7.098C10.29 6.877 11.146 6.767 12 6.763C12.854 6.767 13.71 6.877 14.509 7.098C16.405 5.813 17.244 6.082 17.244 6.082C17.792 7.485 17.447 8.51 17.344 8.762C17.983 9.478 18.374 10.378 18.374 11.478C18.374 15.344 16.035 16.185 13.806 16.434C14.167 16.745 14.489 17.359 14.489 18.318C14.489 19.693 14.477 20.803 14.477 21.018C14.477 21.28 14.657 21.59 15.166 21.492C19.138 20.163 22 16.418 22 12C22 6.477 17.523 2 12 2Z" fill="currentColor"/>
                </svg>
              </a>
              {/* Linkedin */}
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity">
                <img src="/assets/Linkedin.svg" alt="Linkedin" className="w-6 h-6 object-contain" />
              </a>
              {/* Telegram */}
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity">
                 <img src="/assets/Telegram.svg" alt="Telegram" className="w-6 h-6 object-contain" />
              </a>
            </div>
          </div>
        </div>

        <div className="text-center text-[#ABB2BF] text-sm">
          © Copyright 2025. Made by Saju Mia
        </div>
      </div>
    </footer>
  );
};

export default Footer;
