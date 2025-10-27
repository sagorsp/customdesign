import React from 'react';

function Contact() {
  return (
    <section className="py-16 md:py-24 bg-base-100">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-primary mb-4 font-heading">
              Let's Talk
            </h2>
            <p className="text-lg text-base-content mb-8"> 
              Have a project in mind or just want to say hi? My inbox is always open.
            </p>
          </div>

          <div className="card bg-base-200 shadow-lg p-6 md:p-10"> 
            <form
              action="https://formspree.io/f/xdkporan" 
              method="POST"
              className="space-y-4" 
            >

              
              <div className="form-control w-full">
                <label className="label" htmlFor="name">
                  <span className="label-text">Full Name</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Ahamed Sagor"
                  required
                  className="input input-bordered w-full" // DaisyUI input style
                />
              </div>

              {/* DaisyUI Form Control for Email */}
              <div className="form-control w-full">
                <label className="label" htmlFor="email">
                  <span className="label-text">Email Address</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  className="input input-bordered w-full"
                />
              </div>

              <div className="form-control w-full">
                <label className="label" htmlFor="message">
                  <span className="label-text">Message</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Your message..."
                  required
                  className="textarea textarea-bordered w-full" 
                ></textarea>
              </div>

              
              <div className="pt-2">
                <button
                  type="submit"
                  className="btn btn-primary w-full" 
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;