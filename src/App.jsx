import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import UserDetailsPage from "./components/UserDetailsPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UserForm from "./components/UserForm";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        {/* Toast notifications */}
        <ToastContainer
          position="top-right"
          autoClose={3000} // close after 3s
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />

        {/* Navbar */}
        <Navbar />

        {/* Main content */}
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />   
            <Route path="/users/add" element={<UserForm />} />
            <Route path="/users/:id/edit" element={<UserForm />} />
            <Route path="/user/:id" element={<UserDetailsPage />} />
          </Routes>
        </div>

        {/* Footer */}
        <Footer className="mt-5" />
      </div>
    </Router>
  );
}

