import React from 'react';

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded p-6 max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="mb-4 text-gray-700 hover:text-gray-900"
          onClick={onClose}
        >
          Close ✕
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;