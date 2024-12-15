import { FaUser, FaShoppingCart, FaHeart, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../assets/pinkLogo.jpg";
const Header = () => {
    return (
        <header className="w-full bg-pink-500 shadow-md">
            <div className="container mx-auto px-4 sm:px-8 md:px-16 lg:px-40 flex items-center justify-between h-16">
                {/*logo ve search yeri*/}
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <h1 className="text-2xl md:text-3xl font-bold text-white">
                        <Link to="/">velocity.com</Link>
                    </h1>
                    <div className="hidden md:flex w-96 items-center relative">
                        <input
                            className="w-full px-4 py-2 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-300"
                            placeholder="Ürün, kategori veya marka ara"
                            type="text"
                        />
                        <FaSearch className="absolute hover:text-pink-300 transition-colors cursor-pointer right-3 text-pink-600 text-xl"/>
                    </div>
                </div>

                {/*Icons*/}
                <div className="flex items-center gap-6 text-white">
                    <Link className="hover:text-gray-200 transition-colors flex items-center" to="/profile">
                        <FaUser className="text-2xl"/>
                        <span className="ml-2 font-medium text-xl hidden md:block">Hesabım</span>
                    </Link>
                    <Link className="hover:text-gray-200 transition-colors flex items-center" to="/favorites">
                        <FaHeart className="text-2xl"/>
                        <span className="ml-2 font-medium text-xl hidden md:block">Favorilerim</span>
                    </Link>
                    <Link to="/shopping" className="hover:text-gray-200 transition-colors flex items-center">
                        <FaShoppingCart className="text-2xl"/>
                        <span className="ml-2 font-medium text-xl hidden md:block">Sepetim</span>
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
