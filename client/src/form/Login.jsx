import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';
import { FaGoogle, FaFacebook, FaGithub } from 'react-icons/fa';
import { signInWithGoogle } from "../auth/googleAuth";
import { signInWithGitHub } from "../auth/githubAuth";
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from '../features/loginReducer.js';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false); // Checkbox durumu
    const navigate = useNavigate();
    const { isLoggedIn, user, loading, error } = useSelector((state) => state.login); // Redux state
    const dispatch = useDispatch();

    // Sayfa yüklendiğinde localStorage'dan bilgileri al
    useEffect(() => {
        const savedEmail = localStorage.getItem('email');
        const savedPassword = localStorage.getItem('password');
        const savedRememberMe = localStorage.getItem('rememberMe') === 'true'; // String olarak kaydedildiği için bool dönüştür

        if (savedRememberMe) {
            setEmail(savedEmail || '');
            setPassword(savedPassword || '');
            setRememberMe(true);
        }
    }, []);

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(loginStart());

        // E-posta ve şifre kontrolü
        if (!email || !password) {
            toast.error('E-posta ve şifre alanlarını doldurduğunuzdan emin olun.');
            return;
        }

        try {
            const response = await axios.post('http://localhost:3000/api/login', {
                email,
                password,
            });

            toast.success('Başarıyla giriş yaptınız!');
            localStorage.setItem('authToken', response.data.token); // Opsiyonel

            // Redux ile giriş başarılı olduğunda kullanıcı bilgisini kaydet
            dispatch(loginSuccess(response.data.user)); // Kullanıcı bilgileri

            // "Beni Hatırla" seçeneği aktifse bilgileri kaydet
            if (rememberMe) {
                localStorage.setItem('email', email);
                localStorage.setItem('password', password);
                localStorage.setItem('rememberMe', 'true');
            } else {
                localStorage.removeItem('email');
                localStorage.removeItem('password');
                localStorage.removeItem('rememberMe');
            }

            setTimeout(() => {
                navigate('/');
            }, 1250);
        } catch (error) {
            dispatch(loginFailure(error.message || 'Giriş hatası.'));

            // Hata türüne göre mesajlar
            if (error.response) {
                // 404 Durumu - E-posta adresi bulunamadı
                if (error.response.status === 404) {
                    toast.error('Bu e-posta adresi sistemde kayıtlı değil. Lütfen doğru bir e-posta adresi girdiğinizden emin olun.');
                }
                // 400 Durumu - Şifre hatalı
                else if (error.response.status === 400) {
                    toast.error('Girdiğiniz şifre yanlış. Şifrenizi kontrol edin ve tekrar deneyin.');
                }
                // Diğer durumlar - Sunucu hatası veya bilinmeyen hata
                else {
                    toast.error('Bir hata oluştu. Lütfen tekrar deneyin. Eğer sorun devam ederse, destek ekibiyle iletişime geçebilirsiniz.');
                }
            } else if (error.request) {
                // Sunucuya ulaşılmadığında
                toast.error('Sunucuya ulaşılamıyor. İnternet bağlantınızı kontrol edin veya tekrar deneyin.');
            } else {
                // Genel hata durumu
                toast.error('Giriş işlemi sırasında beklenmedik bir hata oluştu. Lütfen tekrar deneyin.');
            }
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
            <Toaster />
            <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-sm sm:max-w-md">
                <div className="text-center mb-8">
                    <h1 className="font-bold text-3xl text-pink-700">velocity.com</h1>
                    <p className="text-pink-800 text-sm mt-1">Hızlı ve güvenli giriş yapın</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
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
                            className="mt-2 block w-full px-4 py-2 rounded-md transition-all ring-2 ring-pink-200 shadow-sm outline-none focus:ring-pink-500"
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
                                onChange={(e) => setPassword(e.target.value)}
                                value={password}
                                type={showPassword ? 'text' : 'password'}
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
                                <FaFacebook size={24}/>
                            </button>
                            <button
                                onClick={handleGitHubSignIn}
                                type="button"
                                className="p-3 rounded-full bg-gray-800 text-white hover:bg-gray-900"
                                aria-label="GitHub ile giriş"
                            >
                                <FaGithub size={24}/>
                            </button>
                        </div>
                    </div>
                    <div className="flex justify-between items-center">
                        <label className="flex items-center text-sm text-gray-600">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)} // Checkbox durumu güncellenir
                                className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
                            />
                            <span className="ml-2">Beni Hatırla</span>
                        </label>
                        <Link to="" className="text-sm text-pink-600 hover:underline">
                            Şifremi Unuttum?
                        </Link>
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 px-4 rounded-md text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
                        disabled={loading}
                    >
                        {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
                    </button>
                </form>
                <p className="mt-6 text-center text-sm text-gray-600">
                    Hesabınız yok mu ? Hemen {" "}
                    <Link to="/signup" className="text-pink-600 hover:underline">
                        kayıt olun!
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
