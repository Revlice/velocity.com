import { NavLink } from "react-router-dom";

const Sidebar = () => {
    const categories = [
        { name: "Moda", go: "/moda" },
        { name: "Elektronik", go: "/elektronik" },
        { name: "Ev & Yaşam", go: "/evyasam" },
        { name: "Anne & Bebek", go: "/annebebek" },
        { name: "Kozmetik & Kişisel Bakım", go: "/kozmetikvekiseselbakim" },
        { name: "Mücevher & Saat", go: "/mücevhervesaat" },
        { name: "Spor & Outdoor", go: "/sporoutdoor" },
        { name: "Kitap, Müzik, Oyun, Film", go: "/eglence" },
        { name: "Otomotiv & Motosiklet", go: "/otomotivmotosiklet" },
    ];

    return (
        <div className="w-60 h-screen hidden sm:block bg-white shadow-md sticky top-0">
            <h2 className="text-lg font-bold text-pink-700 p-4 border-b">Kategoriler</h2>
            <ul className="flex flex-col gap-2 p-4">
                {categories.map((item, index) => (
                    <li key={index}>
                        <NavLink
                            to={item.go}
                            className={({ isActive }) =>
                                `block px-4 py-2 text-sm font-medium transition-colors rounded-md shadow-sm ${
                                    isActive
                                        ? "bg-pink-500 text-white"
                                        : "bg-white text-gray-700 hover:bg-pink-500 hover:text-white"
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Sidebar;
