import React from "react";
import { useNavigate } from "react-router-dom";
import UserList from "../components/UserList";

export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="flex-1 flex flex-col items-center mt-10 px-4 w-full">
      {/* Page Title & Add User button */}
      

      {/* User List */}
      <UserList />
    </main>
  );
}
