import React from "react";
import Button from "./Button";

const SmallProjectCard = ({ tags, title, description, linkText, linkHref }) => {
  return (
    <div className="border border-[#ABB2BF] flex flex-col h-full bg-[#282C33]">
      {/* Tags */}
      <div className="p-2 border-b border-[#ABB2BF] text-[#ABB2BF] text-sm">
        {tags}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-xl font-medium text-white mb-2">{title}</h3>
        <p className="text-[#ABB2BF] text-sm mb-4 flex-1 leading-relaxed">{description}</p>
        
        <div className="mt-auto">
          {linkText && (
            <Button variant="outline" className="px-3 py-1 text-sm border-[#ABB2BF] text-[#ABB2BF] hover:bg-[#ABB2BF]/20 hover:text-white">
              {linkText}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SmallProjectCard;
