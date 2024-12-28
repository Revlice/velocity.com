import { Link } from "react-router-dom";
import {FaFacebook,FaInstagram} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
const Footer = () => {
    return (
        <footer className="bg-gray-800 text-gray-300 py-8">
            <div className="container mx-auto px-4 sm:px-8 md:px-16 lg:px-40">
                <div className="flex flex-wrap justify-between">
                    {/* Hakkımızda */}
                    <div className="w-full sm:w-1/2 md:w-1/4 mb-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Hakkımızda</h3>
                        <p className="text-sm text-gray-400">
                            velocity.com, müşterilerine en iyi alışveriş deneyimini sunmayı amaçlayan bir e-ticaret platformudur.
                        </p>
                    </div>

                    {/* Kategoriler */}
                    <div className="w-full sm:w-1/2 md:w-1/4 mb-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Kategoriler</h3>
                        <ul className="space-y-2">
                            <li><Link to="/moda" className="hover:text-pink-500">Moda</Link></li>
                            <li><Link to="/elektronik" className="hover:text-pink-500">Elektronik</Link></li>
                            <li><Link to="/evyasam" className="hover:text-pink-500">Ev & Yaşam</Link></li>
                            <li><Link to="/annebebek" className="hover:text-pink-500">Anne & Bebek</Link></li>
                        </ul>
                    </div>

                    {/* Müşteri Hizmetleri */}
                    <div className="w-full sm:w-1/2 md:w-1/4 mb-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Müşteri Hizmetleri</h3>
                        <ul className="space-y-2">
                            <li><Link to="/contact" className="hover:text-pink-500">İletişim</Link></li>
                            <li><Link to="/faq" className="hover:text-pink-500">Sıkça Sorulan Sorular</Link></li>
                            <li><Link to="/about" className="hover:text-pink-500">Hakkımızda</Link></li>
                            <li><Link to="/iade-politikasi" className="hover:text-pink-500">İade Politikası</Link></li>
                            <li><Link to="/kargo-takip" className="hover:text-pink-500">Kargo Takip</Link></li>
                        </ul>
                    </div>

                    {/* Sosyal Medya */}
                    <div className="w-full sm:w-1/2 md:w-1/4 mb-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Bizi Takip Edin</h3>
                        <ul className="flex space-x-4">
                            <li>
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-pink-500 transition-colors"
                                >
                                    <FaFacebook className="text-2xl"/>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-pink-500 transition-colors"
                                >
                                    <FaXTwitter className="text-2xl"/>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-pink-500 transition-colors"
                                >
                                    <FaInstagram className="text-2xl"/>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="text-center text-gray-500 mt-8">
                    <p>&copy; 2024 velocity.com. Tüm Hakları Saklıdır.</p>
                    <p className="text-sm font-serif">coded by revlice</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
