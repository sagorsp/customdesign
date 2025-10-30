import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import TypeIt from "typeit";
import ImageSlider3D from '../components/ImageSlider3D';

const skills = [
  'Graphic Design', 'Photography', 'Social Media Management', 'Brand Development',
  'Digital Marketing', 'Creative Strategy', 'Adobe Suite',
  'Graphic Design', 'Photography', 'Social Media Management', 'Brand Development',
  'Digital Marketing', 'Creative Strategy', 'Adobe Suite',
];

function Home() {

  useEffect(() => {
    const instance = new TypeIt("#typing-effect", {
      strings: ["Graphic Designer", "Photographer", "Social Media Manager"],
      speed: 90,
      deleteSpeed: 60,
      lifeLike: true,
      loop: true,
      breakLines: false,
      waitUntilVisible: true,
      cursorColor: 'currentColor'
    }).go();

    return () => {
      instance.destroy();
    };
  }, []);

  return (
    <>
      <div
        className="hero min-h-[90vh]"
        style={{
          backgroundImage: "url('/images/background.jpg')",
          backgroundPosition: 'center 60%', 
        }}
      >
        <div className="hero-overlay bg-opacity-70"></div>
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-max">
            <h1 className="mb-5 text-4xl md:text-6xl font-bold font-heading leading-tight">
              Hi, I'm Ahamed Sagor.
              <br />
              I'm a <span id="typing-effect" className="text-primary"></span>
            </h1>

            <Link
              to="/projects"
              className="btn btn-primary glass"
            >
              View My Work
            </Link>
          </div>
        </div>
      </div>

      <section className="py-24 bg-base-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary mb-12 font-heading">
            Gallery
          </h2>
          <ImageSlider3D/>
        </div>
      </section>

      <section className="py-8 bg-base-200"> 
        <div className="w-full overflow-hidden"> 
          <div className="animate-marquee whitespace-nowrap">
            {skills.map((skill, index) => (
              <span key={index} className="mx-6 text-xl font-medium text-base-content">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;