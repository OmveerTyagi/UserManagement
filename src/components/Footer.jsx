// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="py-4 bg-gray-100 text-gray-600 text-sm border-t">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-center items-center gap-1">
        <p>© {new Date().getFullYear()}</p>
        <p>
          Developed by <span className="font-semibold text-yellow-600">Omveer Tyagi</span>
        </p>
      </div>
    </footer>
  );
}
