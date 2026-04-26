import { Link } from "react-router-dom";
import { useState } from "react";
import { HashLink } from "react-router-hash-link/dist/react-router-hash-link.cjs.production";
export default function Navbar() {
    const [open, setOpen] = useState(false);
    const categories = ["Cars", "Bikes", "Phones", "Computers"];
    return (
        <nav className="bg-white shadow sticky top-0 z-50">
            <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
                <h1 className="font-bold text-xl"><Link to="/">Catalog</Link></h1>
                <div className="hidden md:flex gap-6 items-center">
                    {categories.map((cat) => (
                        <HashLink smooth key={cat} to={`/#${cat}`} className="hover:text-blue-500">
                            {cat}
                        </HashLink>
                    ))}
                    <Link
                        to="/contact"
                        className="bg-black text-white px-4 py-1 rounded"
                    >
                        Contact
                    </Link>
                </div>
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setOpen(!open)}
                >
                    ☰
                </button>
            </div>
            {open && (
                <div className="md:hidden flex flex-col gap-4 px-6 pb-4 bg-white border-t">
                    {categories.map((cat) => (
                        <HashLink
                            key={cat} smooth
                            to={`/#${cat}`}
                            onClick={() => setOpen(false)}
                            className="hover:text-blue-500"
                        >
                            {cat}
                        </HashLink>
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