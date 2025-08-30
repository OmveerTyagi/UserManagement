import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { UsersContext } from "../context/UsersContext";

const UserDetailsPage = () => {
  const { id } = useParams();
  const { users } = useContext(UsersContext);
  const navigate = useNavigate();

  const user = users.find(u => u.id === parseInt(id));

  if (!user) return <p className="text-center mt-10">No user found.</p>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow-md rounded-md">
      <h2 className="text-2xl font-bold mb-4">{user.name}</h2>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>

      <h3 className="mt-4 font-semibold">Address</h3>
      <p>{user.address.street}, {user.address.suite}</p>
      <p>{user.address.city} - {user.address.zipcode}</p>

      <h3 className="mt-4 font-semibold">Company</h3>
      <p>{user.company.name}</p>
      <p>{user.company.catchPhrase}</p>
      <p>{user.company.bs}</p>

      <button
        onClick={() => navigate(-1)}
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
      >
        Back
      </button>
    </div>
  );
};

export default UserDetailsPage;
