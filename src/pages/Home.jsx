import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import TypeIt from "typeit";

// --- ADD SKILLS ARRAY HERE ---
const skills = [
  'Graphic Design', 'Photography', 'Social Media Management', 'Brand Development',
  'Digital Marketing', 'Creative Strategy', 'Adobe Suite',
  'Graphic Design', 'Photography', 'Social Media Management', 'Brand Development',
  'Digital Marketing', 'Creative Strategy', 'Adobe Suite',
];
// --- END SKILLS ARRAY ---

function Home() {

  useEffect(() => {
    const instance = new TypeIt("#typing-effect", {
      strings: ["Graphic Designer", "Photographer", "Social Media Manager"],
      speed: 75, // Note: speed was 0.5, typically it's ~50-100ms
      loop: true, // Changed back to true for continuous loop
      breakLines: false,
      waitUntilVisible: true,
      cursorColor: 'currentColor'
    }).go();

    return () => {
      instance.destroy();
    };
  }, []);

  return (
    // --- WRAP IN REACT FRAGMENT ---
    <>
      {/* --- YOUR EXISTING HERO SECTION --- */}
      <div
        className="hero min-h-[90vh]" // Keep min-height
        style={{
          backgroundImage: "url('/images/background.jpg')",
          // backgroundPosition: 'center 70%' // Use one property for position
          backgroundPosition: 'center 60%', // Adjust vertical position if needed
        }}
      >
        <div className="hero-overlay bg-opacity-70"></div> {/* Adjust opacity if needed */}
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-md">
            <h1 className="mb-5 text-4xl md:text-6xl font-bold font-heading leading-tight">
              Hi, I'm Ahamed Sagor.
              <br />
              I'm a <span id="typing-effect" className="text-primary"></span>
            </h1>

            <Link
              to="/projects"
              // Using btn-primary for better visibility, glass might be hard to see
              className="btn btn-primary glass" // Keep glass if preferred
            >
              View My Work
            </Link>
          </div>
        </div>
      </div>
      {/* --- END HERO SECTION --- */}

      {/* --- ADD SKILLS CAROUSEL SECTION --- */}
      <section className="py-8 bg-base-200"> {/* Section background */}
        <div className="w-full overflow-hidden"> {/* Container to hide overflow */}
          <div className="animate-marquee whitespace-nowrap"> {/* Apply animation */}
            {skills.map((skill, index) => (
              <span key={index} className="mx-6 text-xl font-medium text-base-content"> {/* Style each skill */}
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
      {/* --- END SKILLS CAROUSEL SECTION --- */}
    </>
    // --- END REACT FRAGMENT ---
  );
}

export default Home;