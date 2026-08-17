import React from "react";
import Link from "next/link";

const SectionHeader = ({ title, viewAllLink }) => {
  return (
    <div className="flex items-center justify-between w-full mb-12">
      <div className="flex items-center gap-4 flex-1">
        <h2 className="text-3xl font-medium text-white flex items-center">
          <span className="text-[#C778DD]">#</span>
          {title}
        </h2>
        <div className="h-px bg-[#C778DD] w-32 md:w-64 opacity-50"></div>
      </div>
      
      {viewAllLink && (
        <Link href={viewAllLink} className="text-white hover:text-[#C778DD] transition-colors flex items-center gap-2">
          View all
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M9.33333 0.666656L14.6667 5.99999L9.33333 11.3333L8.39052 10.3905L12.1138 6.66666H0V5.33332H12.1138L8.39052 1.60946L9.33333 0.666656Z" fill="currentColor"/>
          </svg>
        </Link>
      )}
    </div>
  );
};

export default SectionHeader;
