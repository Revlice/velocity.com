import { NavLink } from "react-router-dom";
import { useState } from "react";

const InformationHeader = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="w-full h-auto bg-pink-500 shadow-md">
            <div className="container mx-auto px-4 sm:px-8 md:px-16 lg:px-40 flex items-center justify-between h-16">
                {/* Logo */}
                <div className="text-white font-bold text-xl">
                    <NavLink to="/" className="hover:text-gray-200">
                        Destek Merkezi
                    </NavLink>
                </div>

                {/* Navigation Links (Desktop) */}
                <div className="hidden md:flex gap-8">
                    <NavLink
                        to="/faq"
                        className={({ isActive }) =>
                            isActive
                                ? "text-pink-950 text-sm font-medium"
                                : "text-white text-sm font-medium hover:text-gray-200"
                        }
                    >
                        Sıkça Sorulan Sorular
                    </NavLink>
                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            isActive
                                ? "text-pink-950 text-sm font-medium"
                                : "text-white text-sm font-medium hover:text-gray-200"
                        }
                    >
                        İletişim
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive
                                ? "text-pink-950 text-sm font-medium"
                                : "text-white text-sm font-medium hover:text-gray-200"
                        }
                    >
                        Hakkımızda
                    </NavLink>
                </div>

                {/* Hamburger Menu (Mobile) */}
                <div className="md:hidden">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-white text-2xl focus:outline-none"
                    >
                        {isMenuOpen ? "✖" : "☰"}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white w-full px-4 py-4 shadow-lg">
                    <NavLink
                        to="/faq"
                        className={({ isActive }) =>
                            isActive
                                ? "block text-pink-700 text-sm font-medium bg-pink-200 rounded px-1 py-2"
                                : "block text-pink-700 text-sm font-medium hover:text-pink-500 px-1 py-2"
                        }
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Sıkça Sorulan Sorular
                    </NavLink>
                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            isActive
                                ? "block text-pink-700 text-sm font-medium bg-pink-200 rounded px-1 py-2"
                                : "block text-pink-700 text-sm font-medium hover:text-pink-500 px-1 py-2"
                        }
                        onClick={() => setIsMenuOpen(false)}
                    >
                        İletişim
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive
                                ? "block text-pink-700 text-sm font-medium bg-pink-200 rounded px-1 py-2"
                                : "block text-pink-700 text-sm font-medium hover:text-pink-500 px-1 py-2"
                        }
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Hakkımızda
                    </NavLink>
                </div>
            )}
        </div>
    );
};

export default InformationHeader;
