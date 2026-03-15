import React from "react";

const DeleteAlert = ({ content, onDelete }) => {
  return (
    <div className="">
      <p className="text-sm">{content}</p>
      <div className="flex justify-end mt-6">
        <button
          type="button"
          onClick={onDelete}
          className="add-btn add-btn-fill"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default DeleteAlert;
