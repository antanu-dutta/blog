import React, { useState } from "react";
import Container from "./Container";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import blogsData from "../data/blogs.json";
import BlogCard from "./BlogCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const FeaturedBlog = () => {
  const [blogs, setBlogs] = useState(blogsData);
  const [isLast, setIsLast] = useState(false);
  return (
    <div className="py-16 bg-gray-50">
      <Container>
        {/* Section Heading */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Latest <span className="text-blue-600">Articles</span>
          </h2>

          {/* Navigation Buttons Side by Side */}
          <div className="flex items-center gap-3 ">
            <button
              disabled={!isLast}
              className="prev-btn bg-white disabled:bg-gray-500 shadow-md rounded-full p-2 hover:bg-blue-600 hover:text-white transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              disabled={isLast}
              className="next-btn disabled:bg-gray-500 bg-white shadow-md rounded-full p-2 hover:bg-blue-600 hover:text-white transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={3}
          pagination={{ el: "", clickable: true }}
          onReachEnd={() => setIsLast(true)}
          onReachBeginning={() => setIsLast(false)}
          navigation={{
            nextEl: ".next-btn",
            prevEl: ".prev-btn",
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

export default FeaturedBlog;
