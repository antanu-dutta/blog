import React from "react";
import { useParams } from "react-router-dom";
import Container from "../components/Container";

const BlogDetails = () => {
  const { id } = useParams();

  // Dummy blog data (you can replace this later with DB content)
  const blog = {
    id,
    title: "The Future of Web Development with MERN Stack",
    author: "Antanu Dutta",
    date: "September 17, 2025",
    tags: ["Web Development", "MERN", "JavaScript"],
    coverImage:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    content: `
      The MERN stack (MongoDB, Express.js, React, Node.js) has revolutionized the way developers
      build full-stack applications. It provides a seamless integration between frontend and backend,
      making it one of the most popular choices in modern development.

      In this article, we’ll explore why MERN is so powerful, its advantages, and how it is shaping
      the future of web development.
      
      🔹 **MongoDB** – A flexible NoSQL database that scales easily.
      🔹 **Express.js** – A minimal backend framework that simplifies server-side logic.
      🔹 **React.js** – The king of frontend frameworks for building interactive UIs.
      🔹 **Node.js** – A powerful runtime environment for scalable applications.
      
      With these technologies combined, developers can build apps faster, maintain cleaner code,
      and scale easily for millions of users.
      
      Are you ready to dive into the MERN world?
    `,
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50 py-10">
      <Container>
        {/* Cover Image */}
        <div className="mb-8">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-[300px] md:h-[450px] object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          {blog.title}
        </h1>

        {/* Author + Date */}
        <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
          <span className="font-medium">✍️ {blog.author}</span>
          <span>📅 {blog.date}</span>
        </div>

        {/* Tags */}
        <div className="flex gap-2 mb-8">
          {blog.tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Content */}
        <div className="prose max-w-none prose-lg prose-blue">
          {blog.content.split("\n").map((para, i) => (
            <p key={i} className="mb-4 text-gray-700 leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default BlogDetails;
