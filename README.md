User Management Application

A modern React CRUD application to manage users with create, read, update, delete functionalities. This project uses React functional components, React Hooks, and Context API for state management. It fetches initial user data from JSONPlaceholder API and allows adding, editing, and deleting users locally.

Features:

Core Features
- Fetch Users: Display users from JSONPlaceholder API.
- Create User: Add new users with validations.
- Update User: Edit existing user information.
- Delete User: Remove users from the list.
- Search & Sort: Search users by name and sort alphabetically (A-Z / Z-A).
- Responsive Design: Works seamlessly on desktop, tablet, and mobile.
- Loading States: Shows spinner while fetching or processing data.
- Error Handling: Displays notifications for failed API calls.
- User Details Page: Click a user card to view full details including address and company info.
- Success/error toast notifications for CRUD operations.
- Clear search and reset filters functionality.

Validations:
- Name: letters only (a-z, A-Z), trimmed.
- Username: alphanumeric only.
- Email: valid email format.
- Address fields required: street, city, zipcode.
- Zipcode: numeric, at least 5 digits.
- Company fields optional.

Tech Stack:
- React (Functional Components + Hooks)
- React Router v6
- Context API for state management
- Axios for API requests
- Tailwind CSS for styling
- React Spinners for loading indicators
- React Toastify for notifications

Installation:

1. Clone the repository:
git clone https://github.com/OmveerTyagi/UserManagement.git

2. Navigate into the project folder:
cd user-management-app

3. Install dependencies:
npm install

4. Start the development server:
npm run dev

5. Open your browser and visit:
http://localhost:5173

Project Structure:

src/
├─ components/
│  ├─ UserCard.jsx
│  ├─ UserForm.jsx
│  └─ UserList.jsx
├─ context/
│  └─ UsersContext.jsx
├─ pages/
│  ├─ UserDetails.jsx
│  └─ Home.jsx
├─ App.jsx
├─ main.jsx
└─ index.css

How It Works:

- UserContext stores all users and provides methods to add, edit, and delete.
- UserList fetches users from API (or context) and shows a grid of user cards.
- UserForm handles both add and edit functionality with validation.
- Clicking a user card navigates to User Details page.
- Search & sort are applied locally on the context state.

Responsive Design:

- Desktop: Search bar, sort dropdown, and buttons show full text.
- Mobile: Buttons take full width, toolbar adapts for small screens.

Live Demo:

> Add your live demo link after deployment, e.g., on Vercel or Netlify.
(https://usermanager1.netlify.app/)


