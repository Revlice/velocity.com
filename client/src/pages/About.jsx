import InformationHeader from "../components/Information/InformationHeader.jsx";
import Footer from "../components/Footer.jsx";

const About = () => {
    return (
        <>
            <InformationHeader />
            <main className="px-4 py-8 bg-gray-100">
                {/* Başlık */}
                <section className="max-w-6xl mx-auto text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">
                        Hakkımızda
                    </h1>
                    <p className="text-lg text-gray-600">
                        Bizim hikayemiz, değerlerimiz ve geleceğe olan vizyonumuz hakkında daha fazla bilgi edinin.
                    </p>
                </section>

                {/* Misyon ve Değerler */}
                <section className="max-w-5xl mx-auto mb-12 bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                        Misyonumuz
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        İnovasyon ve kaliteyi ön planda tutarak müşterilerimize en iyi hizmeti sunmayı hedefliyoruz.
                        Toplum için sürdürülebilir çözümler üretmeye odaklanıyoruz ve işimizin her alanında etik
                        değerlerimize sadık kalıyoruz.
                    </p>
                </section>

                {/* Ekip Tanıtımı */}
                <section className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
                        Ekibimiz
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Üye Kartları */}
                        {[
                            { name: "Rahmican Tut", role: "CEO", img: "https://via.placeholder.com/150" },
                            { name: "Ergin Tut", role: "CTO", img: "https://via.placeholder.com/150" },
                            { name: "Özge Tut", role: "Pazarlama Müdürü", img: "https://via.placeholder.com/150" },
                        ].map((member, index) => (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-lg shadow-md text-center"
                            >
                                <img
                                    src={member.img}
                                    alt={member.name}
                                    className="w-24 h-24 mx-auto rounded-full mb-4"
                                />
                                <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                                <p className="text-gray-600">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
            <Footer/>
        </>
    );
};

export default About;
