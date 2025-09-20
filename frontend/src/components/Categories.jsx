import React, { useState } from "react";
import Container from "./Container";
import blogsData from "../data/blogs.json";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import BlogCard from "./BlogCard";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Categories = () => {
  const categories = ["AI", "News", "Politics", "Technology", "Education"];
  const [selectedCategory, setSelectedCategory] = useState("AI");
  const [blogs, setBlogs] = useState(blogsData);
  const [isLast, setIsLast] = useState(false);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);

    const filteredBlogs = blogsData.filter(
      (curElem) => curElem.category.toLowerCase() === category.toLowerCase()
    );
    setBlogs(filteredBlogs);
  };

  return (
    <div className="bg-gray-50 py-16">
      <Container>
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
            Explore by <span className="text-blue-600">Categories</span>
          </h2>
          <div className="flex items-center gap-3 ">
            <button
              disabled={!isLast}
              className="prev-btn-2 bg-white disabled:bg-gray-500 shadow-md rounded-full p-2 hover:bg-blue-600 hover:text-white transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              disabled={isLast}
              className="next-btn-2 disabled:bg-gray-500 bg-white shadow-md rounded-full p-2 hover:bg-blue-600 hover:text-white transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        {/* Section Heading */}

        {/* Categories */}
        <div className="my-10 flex flex-wrap justify-center gap-4">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => handleCategoryChange(cat)}
              className={`px-6 py-2 rounded-lg border border-blue-500 text-blue-600 font-medium
                         hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm ${
                           selectedCategory === cat
                             ? "bg-blue-500 text-white"
                             : ""
                         }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog List */}
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={3}
          pagination={{ el: "", clickable: true }}
          onReachEnd={() => setIsLast(true)}
          onReachBeginning={() => setIsLast(false)}
          navigation={{
            nextEl: ".next-btn-2",
            prevEl: ".prev-btn-2",
          }}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {blogs.map((blog) => (
            <SwiperSlide key={blog.id}>
              <BlogCard data={blog} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </div>
  );
};

export default Categories;
