import React from "react";

const SocialSidebar = () => {
  return (
    <div className="hidden md:flex flex-col items-center gap-4 fixed top-0 left-4 lg:left-10 z-40">
      <img src="/assets/Line 10 (Stroke).png" alt="" className="h-48 object-contain" />
      <a href="https://github.com/saju45" target="_blank" rel="noreferrer" className="hover:opacity-80 transition-opacity">
        <img src="/assets/Github.png" alt="Github" className="w-6 h-6 object-contain" />
      </a>
      <a href="#" target="_blank" rel="noreferrer" className="hover:opacity-80 transition-opacity">
        <img src="/assets/Linkedin.svg" alt="Linkedin" className="w-6 h-6 object-contain" />
      </a>
      <a href="#" target="_blank" rel="noreferrer" className="hover:opacity-80 transition-opacity">
        <img src="/assets/Telegram.svg" alt="Telegram" className="w-6 h-6 object-contain" />
      </a>
    </div>
  );
};

export default SocialSidebar;
