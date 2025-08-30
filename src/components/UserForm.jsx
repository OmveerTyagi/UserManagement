import React, { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { UsersContext } from "../context/UsersContext";

const UserForm = () => {
  const { users, addUser, editUser } = useContext(UsersContext);
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    website: "",
    address: { street: "", suite: "", city: "", zipcode: "" },
    company: { name: "", catchPhrase: "", bs: "" },
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Prefill form if editing
  useEffect(() => {
    if (id) {
      const user = users.find((u) => u.id === parseInt(id));
      if (user) setFormData(user);
    }
  }, [id, users]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("address.")) {
      const key = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        address: { ...prev.address, [key]: value },
      }));
    } else if (name.startsWith("company.")) {
      const key = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        company: { ...prev.company, [key]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Validation function
  const validate = () => {
    const newErrors = {};

    // Name
    if (!formData.name.trim()) newErrors.name = "Name is required";
    else if (!/^[a-zA-Z\s]+$/.test(formData.name))
      newErrors.name = "Name can only contain letters";

    // Username
    if (!formData.username.trim()) newErrors.username = "Username is required";
    else if (!/^[a-zA-Z0-9]+$/.test(formData.username))
      newErrors.username = "Username can only contain letters and numbers";

    // Email
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Invalid email format";

    // Address
    if (!formData.address.street.trim())
      newErrors.addressStreet = "Street is required";
    if (!formData.address.city.trim())
      newErrors.addressCity = "City is required";
    if (!formData.address.zipcode.trim())
      newErrors.addressZipcode = "Zipcode is required";
    else if (!/^\d+$/.test(formData.address.zipcode))
      newErrors.addressZipcode = "Zipcode must be a number";
    else if (formData.address.zipcode.length < 5)
      newErrors.addressZipcode = "Zipcode must be at least 5 digits";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    const trimmedData = {
      ...formData,
      name: formData.name.trim(),
      username: formData.username.trim(),
      email: formData.email.trim(),
      address: {
        street: formData.address.street.trim(),
        suite: formData.address.suite.trim(),
        city: formData.address.city.trim(),
        zipcode: formData.address.zipcode.trim(),
      },
    };

    if (id) {
      editUser({ ...trimmedData, id: parseInt(id) });
    } else {
      addUser(trimmedData);
    }

    setLoading(false);
    navigate("/"); // back to user list
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow-md rounded-md">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
        {id ? "Edit User" : "Add User"}
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Basic Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className={`border p-2 rounded-md w-full ${
                errors.name ? "border-red-500" : ""
              }`}
              required
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              className={`border p-2 rounded-md w-full ${
                errors.username ? "border-red-500" : ""
              }`}
              required
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">{errors.username}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className={`border p-2 rounded-md w-full ${
                errors.email ? "border-red-500" : ""
              }`}
              required
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
          />

          <input
            type="text"
            name="website"
            placeholder="Website"
            value={formData.website}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
          />
        </div>

        {/* Address */}
        <h3 className="text-lg sm:text-xl font-semibold mt-4">Address</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <input
              type="text"
              name="address.street"
              placeholder="Street"
              value={formData.address.street}
              onChange={handleChange}
              className={`border p-2 rounded-md w-full ${
                errors.addressStreet ? "border-red-500" : ""
              }`}
              required
            />
            {errors.addressStreet && (
              <p className="text-red-500 text-sm mt-1">
                {errors.addressStreet}
              </p>
            )}
          </div>

          <input
            type="text"
            name="address.suite"
            placeholder="Suite"
            value={formData.address.suite}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
          />

          <div>
            <input
              type="text"
              name="address.city"
              placeholder="City"
              value={formData.address.city}
              onChange={handleChange}
              className={`border p-2 rounded-md w-full ${
                errors.addressCity ? "border-red-500" : ""
              }`}
              required
            />
            {errors.addressCity && (
              <p className="text-red-500 text-sm mt-1">{errors.addressCity}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              name="address.zipcode"
              placeholder="Zipcode"
              value={formData.address.zipcode}
              onChange={handleChange}
              className={`border p-2 rounded-md w-full ${
                errors.addressZipcode ? "border-red-500" : ""
              }`}
              required
            />
            {errors.addressZipcode && (
              <p className="text-red-500 text-sm mt-1">
                {errors.addressZipcode}
              </p>
            )}
          </div>
        </div>

        {/* Company (optional) */}
        <h3 className="text-lg sm:text-xl font-semibold mt-4">Company</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="company.name"
            placeholder="Company Name"
            value={formData.company.name}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
          />
          <input
            type="text"
            name="company.catchPhrase"
            placeholder="Catch Phrase"
            value={formData.company.catchPhrase}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
          />
          <input
            type="text"
            name="company.bs"
            placeholder="BS"
            value={formData.company.bs}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
          />
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 mt-4 w-full sm:w-auto self-center"
        >
          {id ? "Update User" : "Add User"}
        </button>
      </form>
    </div>
  );
};

export default UserForm;
