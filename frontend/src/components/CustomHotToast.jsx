import React from "react";
import toast, { Toaster } from "react-hot-toast";
import { CheckCircle, AlertTriangle, Info, X } from "lucide-react";

const SimpleToastDemo = () => {
  const showSuccess = () => {
    toast.custom((t) => (
      <div
        className={`${t.visible ? "animate-enter" : "animate-leave"} 
        flex items-center bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg max-w-sm`}
      >
        <CheckCircle className="h-4 w-4 mr-2" />
        <span className="text-sm">Success!</span>
        <button onClick={() => toast.dismiss(t.id)} className="ml-auto">
          <X className="h-3 w-3" />
        </button>
      </div>
    ));
  };

  const showError = () => {
    toast.custom((t) => (
      <div
        className={`${t.visible ? "animate-enter" : "animate-leave"} 
        flex items-center bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg max-w-sm`}
      >
        <AlertTriangle className="h-4 w-4 mr-2" />
        <span className="text-sm">Error occurred!</span>
        <button onClick={() => toast.dismiss(t.id)} className="ml-auto">
          <X className="h-3 w-3" />
        </button>
      </div>
    ));
  };

  const showInfo = () => {
    toast.custom((t) => (
      <div
        className={`${t.visible ? "animate-enter" : "animate-leave"} 
        flex items-center bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg max-w-sm`}
      >
        <Info className="h-4 w-4 mr-2" />
        <span className="text-sm">Info message</span>
        <button onClick={() => toast.dismiss(t.id)} className="ml-auto">
          <X className="h-3 w-3" />
        </button>
      </div>
    ));
  };

  const showCustom = () => {
    toast.custom((t) => (
      <div
        className={`${t.visible ? "animate-enter" : "animate-leave"} 
        bg-white border-l-4 border-purple-500 px-4 py-2 shadow-lg rounded max-w-sm`}
      >
        <div className="flex items-center">
          <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
          <span className="text-gray-800 text-sm">Custom toast</span>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="ml-auto text-gray-500"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
    ));
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-6 text-center">
          Simple Toast Demo
        </h2>

        <div className="space-y-3">
          <button
            onClick={showSuccess}
            className="w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600"
          >
            Show Success
          </button>

          <button
            onClick={showError}
            className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
          >
            Show Error
          </button>

          <button
            onClick={showInfo}
            className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
          >
            Show Info
          </button>

          <button
            onClick={showCustom}
            className="w-full bg-purple-500 text-white py-2 px-4 rounded hover:bg-purple-600"
          >
            Show Custom
          </button>
        </div>
      </div>

      <Toaster position="top-right" />

      <style jsx>{`
        .animate-enter {
          animation: slideIn 0.3s ease-out;
        }
        .animate-leave {
          animation: slideOut 0.2s ease-in;
        }
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default SimpleToastDemo;
