import { FC } from "react";

// Contact page using FC type
const Contact: FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-50 text-center">
      {/* Image - Square with subtle rounded corners */}
      <img
        src="/ansa.jpg"
        alt="Contact"
        width={180}
        height={180}
        className="rounded-md shadow-xl border-2 border-yellow-500 mb-6"
      />

      <h1 className="text-4xl font-semibold text-yellow-700">Get in Touch</h1>
      <p className="mt-4 text-md text-gray-800 max-w-md leading-relaxed">
        Do you have a question, suggestion, or feedback?  
        Reach out via this page and we’ll respond as soon as possible.  
        Your input helps us grow and serve better.
      </p>
    </div>
  );
};

export default Contact;
