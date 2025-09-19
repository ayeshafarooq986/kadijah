import React from "react";

// About page using arrow function
const AboutPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-green-50 text-center">
      {/* Image - Rounded corners with shadow */}
      <img
        src="/ansa.jpg"
        alt="About"
        width={180}
        height={180}
        className="rounded-2xl shadow-lg border-4 border-green-400 mb-6"
      />

      <h2 className="text-4xl font-bold text-green-700">About Us</h2>
      <p className="mt-4 text-gray-700 text-lg max-w-xl leading-loose">
        Learn more about our journey and values here.  
        We focus on creating useful software with modern web technologies.  
        Collaboration and creativity drive everything we do.
      </p>
    </section>
  );
};

export default AboutPage;
