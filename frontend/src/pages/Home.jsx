import React from "react";
import Hero from "../components/Hero";
import FeaturedBlog from "../components/FeaturedBlog";
import Categories from "../components/Categories";
import NewsLater from "../components/NewsLater";

const Home = () => {
  return (
    <section>
      <Hero />
      <FeaturedBlog />
      <Categories />
      <NewsLater />
    </section>
  );
};

export default Home;
