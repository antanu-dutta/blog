import { Album, Newspaper, UserRoundCheck } from "lucide-react";
import React from "react";

const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-80px)] text-center px-4 ">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
        Thoughts Worth <span className="text-blue-600">Sharing</span>
      </h1>

      {/* Subheading */}
      <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl">
        Fresh perspectives on{" "}
        <span className="font-medium text-gray-800">coding</span>,
        <span className="font-medium text-gray-800"> design</span>, and
        <span className="font-medium text-gray-800"> life</span> in the digital
        age.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex flex-wrap gap-4">
        <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white text-sm md:text-base rounded-lg shadow-md hover:bg-primary-hover transition-all duration-300">
          <Album size={18} /> Read the Blog
        </button>
        <button className="flex items-center gap-2 px-6 py-3 bg-white text-primary border border-primary- text-sm md:text-base rounded-lg shadow-md hover:bg-blue-50 transition-all duration-300">
          <UserRoundCheck size={18} /> Subscribe Now
        </button>
      </div>
    </div>
  );
};

export default Hero;
