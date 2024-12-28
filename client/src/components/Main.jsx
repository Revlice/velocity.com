import Sidebar from './Sidebar.jsx';
import Products from './Products.jsx';
import { FaArrowUp } from "react-icons/fa6";
import { useState, useEffect } from "react";

const Main = () => {
    const [showScroll, setShowScroll] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 200) {
                setShowScroll(true);
            } else {
                setShowScroll(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <div className="w-full h-auto bg-white">
            <div className="container mx-auto relative px-4 sm:px-8 md:px-16 lg:px-40 flex justify-between h-auto py-4">
                <Sidebar />
                <Products />
            </div>
            <div
                onClick={scrollToTop}
                className={`right-4 bottom-4 fixed flex justify-center items-center bg-pink-500 hover:bg-pink-700 hover:cursor-pointer transition rounded-full w-12 h-12 transform ${
                    showScroll ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
            >
                <FaArrowUp className="text-2xl text-white hover:text-black" />
            </div>
        </div>
    );
};

export default Main;
