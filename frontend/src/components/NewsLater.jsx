import React, { useState } from "react";
import Container from "./Container";

const NewsLater = () => {
  const [email, setEmail] = useState("");
  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 py-20">
      <Container>
        <div className="flex flex-col items-center justify-center gap-8 text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 max-w-2xl leading-snug">
            📬 Get the latest <span className="text-blue-600">articles</span>{" "}
            delivered straight to your inbox
          </h2>
          <p className="text-gray-600 max-w-xl">
            Stay updated with fresh content, news, and tutorials. No spam, only
            value.
          </p>

          {/* Input Box */}
          <div className="w-full max-w-xl flex bg-white rounded-lg shadow-md overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-6 py-3 outline-none text-gray-700"
            />
            <button
              type="button"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 text-white font-semibold transition-all duration-300"
            >
              Subscribe
            </button>
          </div>

          {/* Note */}
          <p className="text-sm text-gray-500">
            🔒 We respect your privacy. Unsubscribe anytime.
          </p>
        </div>
      </Container>
    </div>
  );
};

export default NewsLater;
