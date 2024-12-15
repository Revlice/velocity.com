import { FaShieldAlt, FaShippingFast, FaCheckCircle, FaUndo } from "react-icons/fa";

const Advert = () => {
    const features = [
        { icon: <FaShieldAlt className="text-pink-500 " />, title: "Güvenli Alışveriş" },
        { icon: <FaShippingFast className="text-pink-500 " />, title: "Hızlı Kargo" },
        { icon: <FaCheckCircle className="text-pink-500 " />, title: "Kalite Garantisi" },
        { icon: <FaUndo className="text-pink-500 " />, title: "Kolay İade" },
    ];

    return (
        <div className="w-full h-auto border-t border-b bg-white">
            <div className="container p-4 mx-auto px-4 sm:px-8 md:px-16 lg:px-40 flex items-center justify-between h-auto py-4 gap-4 flex-wrap">
                {features.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-3 text-4xl  rounded-lg p-4 transition-colors"
                    >
                        {item.icon}
                        <p className="text-sm font-medium text-gray-700">{item.title}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Advert;
