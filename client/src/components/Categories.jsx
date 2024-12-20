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
                <div className="md:hidden">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-3xl text-pink-700 focus:outline-none"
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

                {/* Mobile Sidebar */}
                <div
                    className={`fixed top-0 left-0 h-full w-3/4 max-w-sm bg-white shadow-lg transform ${
                        isMenuOpen ? "translate-x-0" : "-translate-x-full"
                    } transition-transform duration-300 ease-in-out z-50 md:hidden`}
                >
                    <div className="flex flex-col h-full">
                        <div className="flex items-center justify-between px-4 py-4 bg-pink-700">
                            <h2 className="text-white text-lg font-semibold">
                                Kategoriler
                            </h2>
                            <button
                                onClick={() => setIsMenuOpen(false)}
                                className="text-white text-2xl"
                            >
                                <FaTimes />
                            </button>
                        </div>
                        <div className="flex flex-col items-start p-4 gap-4">
                            {categories.map((item, index) => (
                                <Link
                                    key={index}
                                    to={item.go}
                                    className="px-4 py-2 w-full text-sm font-medium text-pink-700 bg-gray-100 hover:bg-pink-500 hover:text-white transition-colors rounded-md"
                                    onClick={() => setIsMenuOpen(false)} // Close menu after clicking a link
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Overlay */}
                {isMenuOpen && (
                    <div
                        className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-40 md:hidden"
                        onClick={() => setIsMenuOpen(false)}
                    ></div>
                )}
            </div>
        </div>
    );
};

export default Categories;
