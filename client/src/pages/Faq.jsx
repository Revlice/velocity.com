import { useState } from "react";
import InformationHeader from "../components/Information/InformationHeader.jsx";
import Footer from "../components/Footer.jsx";

const Faq = () => {
    const [openIndex, setOpenIndex] = useState(null); // Hangi sorunun açık olduğunu takip eder

    const faqs = [
        {
            question: "Sıkça sorulan soru 1 nedir?",
            answer: "Bu sorunun cevabı burada yer alıyor. Daha fazla bilgi için bizimle iletişime geçebilirsiniz.",
        },
        {
            question: "Sıkça sorulan soru 2 nedir?",
            answer: "Bu sorunun cevabı burada yer alıyor. Daha fazla bilgi için bizimle iletişime geçebilirsiniz.",
        },
        {
            question: "Sıkça sorulan soru 3 nedir?",
            answer: "Bu sorunun cevabı burada yer alıyor. Daha fazla bilgi için bizimle iletişime geçebilirsiniz.",
        },
    ];

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index); // Aynı karta tıklanırsa kapatır, değilse açar
    };

    return (
        <>
            <InformationHeader />
            <main className="px-4 py-8 bg-gray-100">
                <section className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
                        Sıkça Sorulan Sorular
                    </h1>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="p-4 bg-white rounded-lg shadow-md"
                            >
                                <button
                                    onClick={() => toggleAccordion(index)}
                                    className="w-full flex justify-between items-center text-lg font-semibold text-gray-800"
                                >
                                    <span>{faq.question}</span>
                                    <svg
                                        className={`w-5 h-5 transform transition-transform duration-300 ${
                                            openIndex === index ? "rotate-180" : ""
                                        }`}
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </button>
                                {openIndex === index && (
                                    <p className="mt-2 text-gray-600">
                                        {faq.answer}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
};

export default Faq;
