import InformationHeader from "../components/Information/InformationHeader.jsx";
import Footer from "../components/Footer.jsx";

const Contact = () => {
    return (
        <>
            <InformationHeader />
            <main className="px-4 py-8 bg-gray-100">
                <section className="max-w-6xl mx-auto">
                    {/* Başlık */}
                    <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
                        İletişime Geçin
                    </h1>

                    {/* İletişim Bilgileri */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h2 className="text-xl font-semibold text-gray-800 mb-4">Adres</h2>
                            <p className="text-gray-600">
                                123 İletişim Sokak, Kadıköy, İstanbul
                            </p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h2 className="text-xl font-semibold text-gray-800 mb-4">E-Posta</h2>
                            <p className="text-gray-600">info@yourdomain.com</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h2 className="text-xl font-semibold text-gray-800 mb-4">Telefon</h2>
                            <p className="text-gray-600">+90 123 456 78 90</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h2 className="text-xl font-semibold text-gray-800 mb-4">Çalışma Saatleri</h2>
                            <p className="text-gray-600">Pazartesi - Cuma: 09:00 - 18:00</p>
                        </div>
                    </div>

                    {/* İletişim Formu */}
                    <div className="bg-white p-8 rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                            Bize Mesaj Gönderin
                        </h2>
                        <form className="space-y-4">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-gray-600 font-medium mb-2"
                                >
                                    İsim
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Adınızı girin"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-gray-600 font-medium mb-2"
                                >
                                    E-Posta
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="E-postanızı girin"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-gray-600 font-medium mb-2"
                                >
                                    Mesaj
                                </label>
                                <textarea
                                    id="message"
                                    rows="4"
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Mesajınızı yazın"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-pink-500 text-white py-3 rounded-lg hover:bg-blue-600 transition duration-300"
                            >
                                Gönder
                            </button>
                        </form>
                    </div>
                </section>
            </main>
            <Footer/>
        </>
    );
};

export default Contact;
