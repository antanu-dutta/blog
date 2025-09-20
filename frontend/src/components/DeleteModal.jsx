import React from "react";

const DeleteModal = ({ selectedBlog, confirmDelete, setShowDeleteModal }) => {
  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
        <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
          <h2 className="text-lg font-semibold mb-4 text-gray-900">
            Delete "{selectedBlog?.title}"?
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            This action cannot be undone. The blog post will be permanently
            deleted.
          </p>
          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <button
              onClick={() => setShowDeleteModal(false)}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Delete Blog
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeleteModal;
