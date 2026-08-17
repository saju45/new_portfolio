import React from "react";
import Button from "./Button";

const ProjectCard = ({ image, tags, title, description, liveLink, cachedLink, githubLink }) => {
  return (
    <div className="border border-[#ABB2BF] flex flex-col h-full bg-transparent">
      {/* Image container */}
      {image && (
        <div className="h-[200px] border-b border-[#ABB2BF] w-full">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}

      {/* Tags */}
      <div className="p-2 border-b border-[#ABB2BF] text-[#ABB2BF] text-base">
        {tags}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-2xl font-medium text-white mb-4">{title}</h3>
        <p className="text-[#ABB2BF] mb-6 flex-1 text-base">{description}</p>
        
        <div className="flex flex-wrap gap-4 mt-auto">
          {liveLink && (
            <Button variant="primary" className="flex items-center gap-2 px-4 py-2">
              Live {"<"}~{">"}
            </Button>
          )}
          {cachedLink && (
            <Button variant="outline" className="flex items-center gap-2 text-[#ABB2BF] border-[#ABB2BF] px-4 py-2 hover:text-white hover:border-white">
              Cached &gt;=
            </Button>
          )}
          {githubLink && (
            <Button variant="outline" className="flex items-center gap-2 text-[#ABB2BF] border-[#ABB2BF] px-4 py-2 hover:text-white hover:border-white">
              Github &lt;~&gt;
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
