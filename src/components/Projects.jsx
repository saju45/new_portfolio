import React from "react";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      image: "/assets/Rectangle 22.png",
      tags: "HTML SCSS Python Flask",
      title: "ChertNodes",
      description: "Minecraft servers hosting",
      liveLink: "https://chertnodes.ru/",
      cachedLink: "#",
    },
    {
      image: "/assets/Rectangle 22.jpg",
      tags: "React Express Discord.js Node.js",
      title: "ProtectX",
      description: "Discord anti-crash bot",
      liveLink: "https://protectx.app/",
    },
    {
      image: "/assets/Rectangle 22 (1).png",
      tags: "CSS Express Node.js",
      title: "Kahoot Answers Viewer",
      description: "Get answers to your kahoot quiz",
      liveLink: "https://kahoot-answers.com/",
    },
  ];

  return (
    <section id="works" className="py-16 relative">
      {/* Background Decorations */}
      <img src="/assets/Frame 28.png" alt="" className="absolute left-0 top-[20%] hidden md:block z-0" />
      <img src="/assets/Rectangle 26.png" alt="" className="absolute right-0 top-[60%] hidden md:block z-0" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeader title="projects" viewAllLink="/projects" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
