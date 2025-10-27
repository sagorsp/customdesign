import React from 'react';

function About() {
  return (
    <section className="py-16 md:py-24 bg-base-200"> 
      <div className="container max-w-4xl mx-auto px-4 text-center">

        <h2 className="text-4xl font-bold text-primary mb-8 font-heading">
          About Me
        </h2>

        
        <div className="avatar mb-8 online"> 
          <div className="w-48 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
            <img src="/images/ahamed-sagor.jpg" alt="A photo of Ahamed Sagor" />
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-left text-lg text-base-content space-y-4">
          <p>
            Hi, I’m Ahamed Sagor — a passionate graphic designer, photographer, and social media manager dedicated to creating designs and visuals that inspire and connect.
          </p>
          <p>
            With years of hands-on experience in creative design, brand development, and digital marketing, I combine artistic vision with strategic thinking to help businesses grow and stand out online. I’m also the founder of Smart Revolution, a platform focused on technology, innovation, and creative growth.
          </p>
          <p>
            Every project I take on is an opportunity to tell a story — through design, photography, and digital presence — that leaves a lasting impression.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;