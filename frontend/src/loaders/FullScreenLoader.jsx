import React from "react";

const FullScreenLoader = ({ show, message = "Loading..." }) => {
  if (!show) return null;

  return (
    <div className="fixed top-0 left-0 inset-0 bg-black/50 bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-white text-lg font-medium">{message}</p>
      </div>
    </div>
  );
};

export default FullScreenLoader;
