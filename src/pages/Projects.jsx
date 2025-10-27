import React from 'react';

function ProjectCard({ title, description, imgSrc, links }) {
  return (
    <div className="card bg-base-100 shadow-xl flex flex-col"> 
      <figure className="h-45 bg-white p-3"> 
        <img src={imgSrc} alt={`${title} logo`} className="object-contain h-full w-full" />
      </figure>
      <div className="card-body flex-grow"> 
        <h2 className="card-title text-primary font-heading">{title}</h2>
        <p>{description}</p>
      </div>
      <div className="card-actions p-6 pt-0"> 
        {links.map((link) => (
          <a
            key={link.text}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm" 
          >
            {link.text}
          </a>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  const projectData = [
    {
      title: "Smart Revolution",
      description: "Manager of a platform focused on technology, innovation, and creative growth.",
      imgSrc: "/images/samartrevolutionlogo.png",
      links: [{ text: "Visit Platform", url: "https://www.facebook.com/smartrevolution.sr/" }]
    },
    {
      title: "Gadget And Park",
      description: "At Gadget & Park, I manage social media, marketing, and content creation to promote our brand...",
      imgSrc: "/images/gadgetandpark.png", 
      links: [
        { text: "Page One", url: "https://www.facebook.com/gadgetandpark/" }, 
        { text: "Page Two", url: "https://www.facebook.com/gadgetandpark/.jfp" }  
      ]
    },
    {
      title: "Moments Keeper",
      description: "At Moments Keeper, I focus on capturing, editing, and presenting memorable moments...",
      imgSrc: "/images/momentskeeper.png", // Ensure path is correct
      links: [{ text: "View Page", url: "#" }] // <-- Update URL
    }
    // Add more projects here if needed
  ];

  return (
    <section className="py-16 md:py-24 bg-base-200">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-primary mb-12 text-center font-heading">
          My Projects
        </h2>

        {/* Grid for project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((project) => (
            <ProjectCard
              key={project.title}
              {...project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;