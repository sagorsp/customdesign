import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import TypeIt from "typeit"; 

function Home() {

  useEffect(() => {
    const instance = new TypeIt("#typing-effect", {
      strings: ["Graphic Designer", "Photographer", "Social Media Manager"],
      speed: 0.5,
      loop: false,
      breakLines: false,
      waitUntilVisible: true,
      cursorColor: 'currentColor'
    }).go();

    return () => {
      instance.destroy();
    };
  }, []); 

  return (
    <div
      className="hero min-h-[90vh]"
      style={{
        backgroundImage: "url('/images/background.jpg')",
        backgroundPosition: 'center 30%',
        backgroundPositionY: 'center 60%' 
      }}
    >
      <div className="hero-overlay bg-opacity-70"></div> 
      <div className="hero-content text-center text-neutral-content">
        <div className="max-w-md">
          <h1 className="mb-5 text-4xl md:text-6xl font-bold font-heading leading-tight">
            Hi, I'm Ahamed Sagor.
            <br />
            I'm a <span id="typing-effect" className="text-primary"></span>
          </h1>

          <Link
            to="/projects"
            className="btn glass"
          >
            View My Work
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;