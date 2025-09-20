import React from "react";
import { Search, Filter } from "lucide-react";

const BlogFilters = ({
  searchTerm,
  setSearchTerm,
  filterCategory,
  setFilterCategory,
  categories,
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Search */}
      <div className="relative flex-1">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />
        <input
          type="text"
          placeholder="Search blogs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-xl shadow-md bg-gradient-to-r from-white to-gray-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all duration-300 hover:shadow-lg"
        />
      </div>

      {/* Filter */}
      <div className="relative min-w-[160px]">
        <Filter
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="w-full pl-10 pr-8 py-2 rounded-xl shadow-md bg-gradient-to-r from-white to-gray-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all duration-300 hover:shadow-lg"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default BlogFilters;
