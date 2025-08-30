import React from "react";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function UserCard({ user, onEdit, onDelete, onCardClick }) {
  return (
    <div
      className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center justify-between w-full max-w-sm mx-auto transition-transform hover:scale-105 cursor-pointer"
      onClick={onCardClick}
    >
      {/* User avatar */}
      {user.avatar ? (
        <img
          src={user.avatar}
          alt={user.name}
          className="w-20 h-20 rounded-full mb-3 object-cover"
        />
      ) : (
        <div className="w-20 h-20 rounded-full bg-gray-300 flex items-center justify-center mb-3 text-gray-600">
          {user.name[0]}
        </div>
      )}

      {/* Basic info */}
      <h3 className="text-lg font-semibold text-center truncate">{user.name}</h3>
      <p className="text-gray-500 text-sm text-center truncate">{user.email}</p>

      {/* Buttons */}
      <div className="flex gap-3 mt-4 w-full">
        <button
          onClick={(e) => {
            e.stopPropagation(); // Prevent card click
            onEdit(user);
          }}
          className="flex-1 bg-yellow-500 text-white py-2 rounded-md hover:bg-yellow-600 flex items-center justify-center gap-1"
        >
          <EditIcon fontSize="small" /> Edit
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation(); // Prevent card click
            onDelete(user.id);
          }}
          className="flex-1 bg-red-500 text-white py-2 rounded-md hover:bg-red-600 flex items-center justify-center gap-1"
        >
          <DeleteIcon fontSize="small" /> Delete
        </button>
      </div>
    </div>
  );
}
