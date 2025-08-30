import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const UsersContext = createContext();

export const UsersProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch users from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        setUsers(res.data);
      } catch (error) {
        toast.error("⚠️ Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Add user
  const addUser = async (newUser) => {
    try {
      const res = await axios.post("https://jsonplaceholder.typicode.com/users", newUser);
      // Add to local state (API won't actually persist)
      setUsers([...users, { ...res.data, id: Date.now() }]);
      toast.success("✅ User added successfully!");
    } catch (error) {
      toast.error("⚠️ Failed to add user!");
    }
  };

  // Edit user
  const editUser = async (updatedUser) => {
    try {
      await axios.put(
        `https://jsonplaceholder.typicode.com/users/${updatedUser.id}`,
        updatedUser
      );
      setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
      toast.success("✅ User updated successfully!");
    } catch (error) {
      toast.error("⚠️ Failed to update user!");
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
      setUsers(users.filter((u) => u.id !== id));
      toast.success("✅ User deleted successfully!");
    } catch (error) {
      toast.error("⚠️ Failed to delete user!");
    }
  };

  return (
    <UsersContext.Provider
      value={{ users, loading, addUser, editUser, deleteUser }}
    >
      {children}
    </UsersContext.Provider>
  );
};
