import { Link } from "react-router-dom";

// src/components/Footer.jsx
export default function Footer() {
    return (
        <footer className="bg-black text-white mt-10">
            <div className="max-w-6xl mx-auto px-6 py-10 grid gap-16 md:grid-cols-3">

                {/* About */}
                <div>
                    <h2 className="text-lg font-semibold mb-2">About</h2>
                    <p className="text-sm text-gray-400 ">
                        I
                        craft
                        clean
                        UIs,
                        build
                        scalable
                        web
                        apps,
                        and
                        make
                        ideas
                        click
                        into
                        code.
                        From
                        design
                        to
                        deployment,
                        I
                        don’t
                        just
                        develop
                        -
                        I
                        deliver.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h2 className="text-lg font-semibold mb-2">Quick Links</h2>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li>
                            <a href="https://hemanshu-mishra.vercel.app/" target="_blank">
                                Portfolio
                            </a>
                        </li>
                        <li>
                            <a href="/Himanshu's_frontenddeveloper.pdf" download>
                                Download Resume
                            </a>
                        </li>
                        <li>
                            <a href="https://linkedin.com/in/himanshumishra17" target="_blank">
                                LinkedIn
                            </a>
                        </li>
                        <li>
                            <a href="https://github.com/himanshu12866" target="_blank">
                                GitHub
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h2 className="text-lg font-semibold mb-2">
                        <Link to="/contact">Contact</Link>
                    </h2>
                    <p className="text-sm text-gray-400">
                        Let’s build something meaningful.
                    </p>
                    <a href="mailto:manshu010m@gmail.com" className="text-sm mt-5 pt-5">Manshu010m@gmail.com</a>
                    <p>
                  <a href="https://github.com/Himanshu12866/catalog-app.git" target="_blank">

                        View Repository
                    </a>
                    </p>
                </div>
            </div>

            {/* Bottom Line */}
            <div className="text-center text-xs text-gray-500 border-t border-gray-800 py-4">
                © {new Date().getFullYear()} Developed by You
            </div>
        </footer>
    );
}