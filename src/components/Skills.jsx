import React from "react";
import SectionHeader from "./SectionHeader";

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

const Skills = () => {
  return (
    <section className="py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeader title="skills" />

        <div className="flex flex-col md:flex-row mt-12 gap-12">
          {/* Left: Decorative shapes */}
          <div className="flex-1 hidden md:block">
            {/* Using a fixed-size container and precise left/top coordinates for pixel-perfect matching */}
            <div className="relative w-full max-w-[340px] h-[250px] mx-auto md:mx-0">
              {/* Dots top left */}
              <img src="/assets/Dots.png" alt="" className="absolute top-0 left-0 w-[50px] h-[50px]" />
              
              {/* Large square top right */}
              <img src="/assets/Rectangle 24.png" alt="" className="absolute top-[10px] left-[230px] w-[70px] h-[70px]" />

              {/* Logo (overlapping squares) bottom left */}
              <img src="/assets/Logo.png" alt="" className="absolute top-[100px] left-[10px] w-[90px] h-[90px]" />

              {/* Dots center bottom */}
              <img src="/assets/Dots (1).png" alt="" className="absolute top-[70px] left-[120px] w-[50px] h-[50px]" />

              {/* Small square right */}
              <img src="/assets/Rectangle 23.png" alt="" className="absolute top-[160px] left-[200px] w-[42px] h-[42px]" />
            </div>
          </div>

          {/* Right: Skill boxes in a masonry-like grid */}
          <div className="flex-[1.5] flex gap-4 flex-wrap md:flex-nowrap">
            {/* Column 1 */}
            <div className="flex flex-col gap-4 flex-1">
              <SkillBox title="Languages" skills="TypeScript Lua Python JavaScript" />
            </div>
            {/* Column 2 */}
            <div className="flex flex-col gap-4 flex-1">
              <SkillBox title="Databases" skills="SQLite PostgreSQL Mongo" />
              <SkillBox title="Other" skills="HTML CSS EJS SCSS REST Jinja" />
            </div>
            {/* Column 3 */}
            <div className="flex flex-col gap-4 flex-1">
              <SkillBox title="Tools" skills="VSCode Neovim Linux Figma XFCE Arch Git Font Awesome" />
              <SkillBox title="Frameworks" skills="React Vue Disnake Discord.js Flask Express.js" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
