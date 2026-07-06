import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const links = [
        { name: "Home", path: "/" },
        { name: "Research", path: "/research" },
        { name: "Team", path: "/team" },
        { name: "Publications", path: "/publications" },
        { name: "Gallery", path: "/gallery" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
                scrolled
                    ? "bg-white shadow-lg"
                    : "bg-white/70 backdrop-blur-md"
            }`}
        >
            <div className="container flex items-center justify-between h-20">

                <Link to="/" className="flex items-center gap-3">

                    <img
                        src="/src/assets/logo.png"
                        alt="SBILab"
                        className="w-14"
                    />

                    <div>

                        <h1 className="font-extrabold text-2xl text-blue-900">
                            SBILab
                        </h1>

                        <p className="text-sm text-gray-500">
                            IIIT Delhi
                        </p>

                    </div>

                </Link>

                <div className="hidden lg:flex gap-10 font-semibold">

                    {links.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `transition ${
                                    isActive
                                        ? "text-blue-700"
                                        : "text-gray-700 hover:text-blue-700"
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}

                </div>

                <button
                    className="lg:hidden"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X /> : <Menu />}
                </button>

            </div>

            {open && (

                <div className="lg:hidden bg-white">

                    {links.map((item) => (

                        <NavLink
                            key={item.name}
                            to={item.path}
                            onClick={() => setOpen(false)}
                            className="block px-6 py-4 border-b"
                        >
                            {item.name}
                        </NavLink>

                    ))}

                </div>

            )}

        </nav>
    );
}