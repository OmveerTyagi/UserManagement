import React, { useState, useContext } from "react";
import UserCard from "./UserCard";
import ClearIcon from "@mui/icons-material/Clear";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";
import { UsersContext } from "../context/UsersContext";
import { BeatLoader } from "react-spinners";

const UserList = () => {
  const { users, loading, deleteUser } = useContext(UsersContext);
  const [search, setSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const navigate = useNavigate();

  // Filter + sort
  const filteredUsers = users
    .filter((user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
    )
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const handleSearch = () => setSearchQuery(search);
  const handleClear = () => {
    setSearch("");
    setSearchQuery("");
  };

  const handleEdit = (user) => {
    navigate(`/users/${user.id}/edit`);
  };

  if (loading)
    return (
      <div className="flex justify-center items-center mt-10">
        <BeatLoader color="#38bdf8" loading={loading} size={50} speedMultiplier={2} />
      </div>
    );

  if (!users.length)
    return <p className="text-center mt-10 text-gray-500">No users found.</p>;

  return (
    <div className="w-full max-w-6xl mt-6 mx-auto p-2">
    <div className="flex flex-wrap-reverse sm:flex-col">
      {/* Header */}
      <div className="w-full flex flex-col sm:flex-row justify-between items-center mb-6 gap-3">
  <h1 className="text-2xl font-bold hidden sm:block">User Management</h1>
  <button
    onClick={() => navigate("/users/add")}
    className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition w-full sm:w-auto"
  >
    <span className="sm:hidden">Add New User</span>
    <span className="hidden sm:inline">Add New User</span>
  </button>
</div>


      {/* Toolbar */}
      <div className="flex flex-wrap-reverse sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border p-2 rounded-md w-full sm:w-40 shrink-0"
        >
          <option value="asc">Sort: A → Z</option>
          <option value="desc">Sort: Z → A</option>
        </select>

        <div className="flex w-full sm:w-1/2 gap-2 mt-2 sm:mt-0 flex-wrap justify-end">
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 rounded-l-md flex-grow min-w-[70px] max-w-[250px] outline-none"
          />
          <button
            onClick={handleSearch}
            className="bg-yellow-500 text-white px-4 rounded-r-md hover:bg-yellow-600 flex items-center justify-center shrink-0"
          >
            Search
          </button>
          {searchQuery && (
            <button
              onClick={handleClear}
              className="bg-gray-400 text-white px-3 rounded hover:bg-gray-500 flex items-center justify-center shrink-0"
            >
              <ClearIcon fontSize="small" />
            </button>
          )}
        </div>
      </div>
      </div>

      {/* User Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onEdit={handleEdit}
            onDelete={() => deleteUser(user.id)}
            onCardClick={() => navigate(`/user/${user.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default UserList;
