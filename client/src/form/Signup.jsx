import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';
import { FaGoogle, FaFacebook, FaGithub } from 'react-icons/fa';
import axios from 'axios';
import { toast,Toaster} from 'react-hot-toast';
import { signInWithGoogle } from "../auth/googleAuth";
import { signInWithGitHub } from "../auth/githubAuth";

const Signup = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [name,setName] = useState("");
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password.length < 6) {
            toast.error("Şifren en az 6 karakterli olmalı!");
            return;
        }

        // Şifre kontrolü
        if (password !== passwordConfirm) {
            toast.error("Şifreler eşleşmiyor!");
            return;
        }

        try {
            const response = await axios.post("http://localhost:3000/api/register", {
                email,
                password,
                name
            });

            if (response.status === 201) {
                toast.success("Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz...");
                setTimeout(() => navigate("/login"), 2000);
            } else {
                toast.error("Kayıt sırasında bir hata oluştu.");
            }
        } catch (error) {
            console.error("Kayıt hatası:", error.message);
            toast.error("Kayıt işlemi başarısız. Lütfen tekrar deneyin.");
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            await signInWithGoogle();
            toast.success("Google ile başarıyla giriş yaptınız!");
        } catch (error) {
            console.error("Google Giriş Hatası:", error.message);
            toast.error("Google ile giriş başarısız oldu!");
        }
    };

    const handleGitHubSignIn = async () => {
        try {
            await signInWithGitHub();
            toast.success("GitHub ile başarıyla giriş yaptınız!");
        } catch (error) {
            console.error("GitHub Giriş Hatası:", error.message);
            toast.error("GitHub ile giriş başarısız oldu!");
        }
    };


    return (
        <div className="w-full h-screen flex justify-center items-center bg-pink-500">
            <Toaster/>
            <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-sm sm:max-w-md">
                <div className="text-center mb-8">
                    <h1 className="font-bold text-3xl text-pink-800">velocity.com</h1>
                    <p className="text-pink-800 text-sm mt-1">Hemen kayıt olun!</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Ad Soyad:
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="mt-1 block w-full px-4 py-2 rounded-md transition-all ring-2 ring-pink-200 shadow-sm outline-none focus:ring-pink-500"
                            placeholder="İsminizi ve soyisminizi giriniz"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            E-posta:
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="mt-1 block w-full px-4 py-2 rounded-md transition-all ring-2 ring-pink-200 shadow-sm outline-none focus:ring-pink-500"
                            placeholder="E-posta adresinizi girin"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                            Şifre:
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="mt-2 block w-full px-4 py-2 rounded-md transition-all ring-2 ring-pink-200 shadow-sm outline-none focus:ring-pink-500"
                                placeholder="Şifrenizi girin"
                            />
                            <button
                                type="button"
                                onClick={togglePasswordVisibility}
                                className="absolute inset-y-0 right-3 flex items-center text-pink-500 hover:text-pink-700"
                            >
                                {showPassword ? <AiFillEyeInvisible size={20}/> : <AiFillEye size={20}/>}
                            </button>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="password-confirm" className="block text-sm font-medium text-gray-700">
                            Şifre Tekrarı:
                        </label>
                        <div className="relative">
                            <input
                                id="password-confirm"
                                name="password-confirm"
                                type={showPassword ? "text" : "password"}
                                value={passwordConfirm}
                                onChange={(e) => setPasswordConfirm(e.target.value)}
                                required
                                className="mt-2 block w-full px-4 py-2 rounded-md transition-all ring-2 ring-pink-200 shadow-sm outline-none focus:ring-pink-500"
                                placeholder="Şifrenizi tekrar girin"
                            />
                            <button
                                type="button"
                                onClick={togglePasswordVisibility}
                                className="absolute inset-y-0 right-3 flex items-center text-pink-500 hover:text-pink-700"
                            >
                                {showPassword ? <AiFillEyeInvisible size={20}/> : <AiFillEye size={20}/>}
                            </button>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 px-4 rounded-md text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
                    >
                        Kayıt Ol
                    </button>
                </form>
                <div className="mt-6">
                    <p className="text-center text-sm text-gray-600">Veya sosyal hesaplarınızla devam edin</p>
                    <div className="flex justify-center mt-4 gap-4">
                        <button
                            onClick={handleGoogleSignIn}
                            type="button"
                            className="p-3 rounded-full bg-red-500 text-white hover:bg-red-600"
                            aria-label="Google ile giriş"
                        >
                            <FaGoogle size={24}/>
                        </button>
                        <button
                            type="button"
                            className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700"
                            aria-label="Facebook ile giriş"
                        >
                            <FaFacebook size={24} />
                        </button>
                        <button
                            onClick={handleGitHubSignIn}
                            type="button"
                            className="p-3 rounded-full bg-gray-800 text-white hover:bg-gray-900"
                            aria-label="GitHub ile giriş"
                        >
                            <FaGithub size={24} />
                        </button>
                    </div>
                </div>
                <p className="mt-6 text-center text-sm text-gray-600">
                    Zaten bir hesabınız var mı?{" "}
                    <Link to="/login" className="text-pink-600 hover:underline">
                        Giriş Yap
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
