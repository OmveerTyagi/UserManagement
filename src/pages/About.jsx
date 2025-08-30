// src/pages/About.jsx
export default function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-6">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-2xl text-center">
        <h1 className="text-3xl font-bold text-yellow-600 mb-4">
          About User Manager
        </h1>
        <p className="text-gray-700 leading-relaxed">
          The <span className="font-semibold">User Manager Application</span> 
          is a simple CRUD app built with React, Tailwind CSS, and Material UI. 
          It allows you to <strong>create, read, update, and delete users</strong>.
        </p>
        <p className="text-gray-700 mt-3 leading-relaxed">
          The app ensures smooth user interaction with form validation, 
          animations, and a responsive layout. You can:
        </p>
        <ul className="list-disc list-inside text-left mt-3 text-gray-700">
          <li>Create new users with name, email, and phone number.</li>
          <li>Update existing users’ details without changing their ID.</li>
          <li>Delete users instantly from the list.</li>
          <li>Enjoy a smooth transition effect when opening the form.</li>
        </ul>
        <p className="text-gray-700 mt-4">
          This project demonstrates <strong>React functional components, hooks, form validation, 
          and API integration</strong>. It’s styled with Tailwind CSS and uses 
          Material UI transitions for a modern look.
        </p>
      </div>
    </div>
  );
}
