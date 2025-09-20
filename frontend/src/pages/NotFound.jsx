import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-gray-50 px-4">
      {/* 404 Title */}
      <h1 className="text-7xl sm:text-9xl font-bold text-blue-600 mb-6">404</h1>

      {/* Message */}
      <p className="text-xl sm:text-2xl text-gray-700 font-semibold mb-4 text-center">
        Oops! The page you’re looking for doesn’t exist.
      </p>
      <p className="text-gray-500 mb-8 text-center max-w-md">
        It might have been moved, deleted, or you may have typed the wrong URL.
      </p>

      {/* Navigation Button */}
      <Link
        to="/"
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium rounded-lg shadow-lg transition"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
