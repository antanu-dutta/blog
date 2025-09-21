const WaveLoader = () => (
  <div className="flex items-center space-x-1">
    <div className="w-1 h-6 bg-blue-500 animate-wave"></div>
    <div
      className="w-1 h-6 bg-blue-500 animate-wave"
      style={{ animationDelay: "0.1s" }}
    ></div>
    <div
      className="w-1 h-6 bg-blue-500 animate-wave"
      style={{ animationDelay: "0.2s" }}
    ></div>
    <div
      className="w-1 h-6 bg-blue-500 animate-wave"
      style={{ animationDelay: "0.3s" }}
    ></div>
    <div
      className="w-1 h-6 bg-blue-500 animate-wave"
      style={{ animationDelay: "0.4s" }}
    ></div>
    <style jsx="true">{`
      @keyframes wave {
        0%,
        40%,
        100% {
          transform: scaleY(0.4);
        }
        20% {
          transform: scaleY(1);
        }
      }
      .animate-wave {
        animation: wave 1.2s infinite ease-in-out;
      }
    `}</style>
  </div>
);

export default WaveLoader;
