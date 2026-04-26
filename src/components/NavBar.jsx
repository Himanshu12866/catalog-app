// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const categories = ["Cars", "Bikes", "Phones", "Computers"];

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        {/* Logo */}
        <h1 className="font-bold text-xl">Catalog</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          {categories.map((cat) => (
            <a key={cat} href={`#${cat}`} className="hover:text-blue-500">
              {cat}
            </a>
          ))}

          <Link
            to="/contact"
            className="bg-black text-white px-4 py-1 rounded"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-4 bg-white border-t">
          {categories.map((cat) => (
            <a
              key={cat}
              href={`#${cat}`}
              onClick={() => setOpen(false)}
              className="hover:text-blue-500"
            >
              {cat}
            </a>
          ))}

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="bg-black text-white px-4 py-2 rounded text-center"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}