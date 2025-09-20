import React from "react";

const Pagination = ({
  currentPage,
  totalPages,
  setCurrentPage,
  indexOfFirst,
  indexOfLast,
  totalItems,
}) => {
  return (
    totalPages > 1 && (
      <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4 bg-white px-6 py-4 rounded-xl shadow-md">
        {/* Info */}
        <p className="text-sm text-gray-600 text-center sm:text-left">
          Showing{" "}
          <span className="font-medium text-gray-900">{indexOfFirst + 1}</span>{" "}
          to{" "}
          <span className="font-medium text-gray-900">
            {Math.min(indexOfLast, totalItems)}
          </span>{" "}
          of <span className="font-medium text-gray-900">{totalItems}</span>{" "}
          results
        </p>

        {/* Pagination buttons */}
        <div className="flex flex-wrap justify-center sm:justify-end gap-2">
          {/* Previous */}
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            className="px-3 sm:px-4 py-2 text-sm rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          {/* Page numbers */}
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 sm:px-4 py-2 text-sm rounded-lg transition-colors ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white font-medium"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {i + 1}
            </button>
          ))}

          {/* Next */}
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            className="px-3 sm:px-4 py-2 text-sm rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    )
  );
};

export default Pagination;
