import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';
import { FaGoogle, FaFacebook, FaGithub } from 'react-icons/fa';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    return (
        <div className="w-full h-screen flex justify-center items-center bg-pink-500">
            <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-sm sm:max-w-md">
                <div className="text-center mb-8">
                    <h1 className="font-bold text-3xl text-pink-700">velocity.com</h1>
                    <p className="text-pink-800 text-sm mt-1">Hızlı ve güvenli giriş yapın</p>
                </div>
                <form className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">E-posta:</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            className="mt-2 block w-full px-4 py-2 rounded-md transition-all ring-2 ring-pink-200 shadow-sm outline-none focus:ring-pink-500"
                            placeholder="E-posta adresinizi girin"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Şifre:</label>
                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                required
                                className="mt-2 block w-full px-4 py-2 rounded-md transition-all ring-2 ring-pink-200 shadow-sm outline-none focus:ring-pink-500"
                                placeholder="Şifrenizi girin"
                            />
                            <button
                                type="button"
                                onClick={togglePasswordVisibility}
                                className="absolute inset-y-0 right-3 flex items-center text-pink-500 hover:text-pink-700"
                            >
                                {showPassword ? <AiFillEyeInvisible size={20} /> : <AiFillEye size={20} />}
                            </button>
                        </div>
                    </div>
                    <div className="flex justify-between items-center">
                        <label className="flex items-center text-sm text-gray-600">
                            <input
                                type="checkbox"
                                className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
                            />
                            <span className="ml-2">Beni Hatırla</span>
                        </label>
                        <Link to="#" className="text-sm text-pink-600 hover:underline">
                            Şifremi Unuttum?
                        </Link>
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 px-4 rounded-md text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
                    >
                        Giriş Yap
                    </button>
                </form>
                <div className="mt-6">
                    <p className="text-center text-sm text-gray-600">Veya sosyal hesaplarınızla devam edin</p>
                    <div className="flex justify-center mt-4 gap-4">
                        <button
                            type="button"
                            className="p-3 rounded-full bg-red-500 text-white hover:bg-red-600"
                            aria-label="Google ile giriş"
                        >
                            <FaGoogle size={24} />
                        </button>
                        <button
                            type="button"
                            className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700"
                            aria-label="Facebook ile giriş"
                        >
                            <FaFacebook size={24} />
                        </button>
                        <button
                            type="button"
                            className="p-3 rounded-full bg-gray-800 text-white hover:bg-gray-900"
                            aria-label="GitHub ile giriş"
                        >
                            <FaGithub size={24} />
                        </button>
                    </div>
                </div>
                <p className="mt-6 text-center text-sm text-gray-600">
                    Hesabınız yok mu?{' '}
                    <Link to="/signup" className="text-pink-600 hover:underline">
                        Kayıt Ol
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
