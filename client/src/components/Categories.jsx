import { Link } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Categories = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const categories = [
        { name: "Moda", go: "/moda" },
        { name: "Elektronik", go: "/elektronik" },
        { name: "Ev & Yaşam", go: "/evyasam" },
        { name: "Anne & Bebek", go: "/annebebek" },
        { name: "Kozmetik & Kişisel Bakım", go: "/kozmetikvekiseselbakim" },
        { name: "Mücevher & Saat", go: "/mücevhervesaat" },
        { name: "Spor & Outdoor", go: "/sporoutdoor" },
        { name: "Kitap, Müzik, Oyun, Film", go: "/eglence" },
        { name: "Otomotiv & Motosiklet", go: "/otomotivmotosiklet" },
    ];

    return (
        <div className="w-full h-auto shadow-md bg-white">
            <div className="container mx-auto px-4 sm:px-8 md:px-16 lg:px-40 flex items-center justify-between h-auto py-4">
                {/* Hamburger Icon */}
                <div className="md:hidden hidden lg:block">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-3xl text-pink-700"
                    >
                        {isMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Desktop Categories */}
                <div className="hidden md:flex flex-wrap items-center gap-6">
                    {categories.map((item, index) => (
                        <Link
                            key={index}
                            to={item.go}
                            className="px-4 py-2 text-sm font-medium text-pink-700 bg-white hover:bg-pink-500 hover:text-white transition-colors rounded-md shadow-sm shadow-pink-600"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="flex flex-col items-center  gap-4 mt-4 md:hidden">
                        {categories.map((item, index) => (
                            <Link
                                key={index}
                                to={item.go}
                                className="px-4 py-2 text-sm font-medium text-pink-700 bg-white hover:bg-pink-500 hover:text-white transition-colors rounded-md shadow-sm shadow-pink-600 w-full text-center"
                                onClick={() => setIsMenuOpen(false)} // Close menu after clicking a link
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Categories;
