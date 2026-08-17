import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import PageHeader from "../../components/PageHeader";
import SectionHeader from "../../components/SectionHeader";
import ProjectCard from "../../components/ProjectCard";
import SmallProjectCard from "../../components/SmallProjectCard";

export default function ProjectsPage() {
  const completeApps = [
    {
      image: "/assets/Rectangle 22.png",
      tags: "Shopify Liquid Tailwind CSS",
      title: "S-Brillet",
      description: "Premium Stone Collection Store",
      liveLink: "https://sbrillet.com/",
    },
    {
      image: "/assets/Rectangle 22.jpg",
      tags: "Shopify Liquid Sections",
      title: "Kick-Cam",
      description: "Camera & Photography Store",
      liveLink: "https://kick-cam.myshopify.com/",
    },
    {
      image: "/assets/Rectangle 22 (1).png",
      tags: "Shopify Dynamic Blocks",
      title: "ZayLora",
      description: "Hijab & Modest Fashion Store",
      liveLink: "https://thezaylora.com/",
    },
    {
      image: "/assets/Rectangle 22.png",
      tags: "Shopify Mobile-First",
      title: "Ayahcollection",
      description: "Hijab Store with Custom Sections",
      liveLink: "https://ayahcollection.com/",
    },
    {
      image: "/assets/Rectangle 22.jpg",
      tags: "Shopify Custom Theme",
      title: "Taut-Test",
      description: "Beauty Product Store (pwd: 1)",
      liveLink: "https://taut-test-2.myshopify.com/",
    },
  ];

  const smallProjects = [
    {
      tags: "React Node.js Express MongoDB",
      title: "Full-Stack Training",
      description: "One Year Academy training projects",
      linkText: "Github <~>",
    },
    {
      tags: "HTML CSS JS",
      title: "Web Development",
      description: "Learn With Sumit web dev bootcamp",
      linkText: "Github <~>",
    },
    {
      tags: "Shopify JSON Liquid",
      title: "Custom Blocks",
      description: "Custom dynamic blocks for Shopify themes",
      linkText: "Github <~>",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <PageHeader title="projects" subtitle="List of my projects" />

          {/* Complete Apps Section */}
          <div className="mb-16">
            <SectionHeader title="complete-apps" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {completeApps.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </div>

          {/* Small Projects Section */}
          <div>
            <SectionHeader title="small-projects" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {smallProjects.map((project, index) => (
                <SmallProjectCard key={index} {...project} />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
