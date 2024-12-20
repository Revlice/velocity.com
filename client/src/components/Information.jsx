import {Link} from "react-router-dom";
import { MdQuestionAnswer } from "react-icons/md";

const Information = () => {
    return(
        <div className="w-full bg-pink-200 hidden lg:block ">
            <div className="container mx-auto px-40 flex items-center justify-between">
                <div className="flex items-center">
                    <Link to="/faq"
                        className="hover:text-pink-600/70 transition-colors text-pink-600 flex items-center">
                        Sıkça Sorulan Sorular <MdQuestionAnswer className="mt-1 ml-1.5"/>
                    </Link>
                </div>
                <div className="flex items-center gap-6 text-white">
                    <Link className="hover:text-pink-600/70 transition-colors text-pink-600" to="/about">
                        Hakkımızda
                    </Link>
                    <Link className="hover:text-pink-600/70 transition-colors text-pink-600" to="/contact">
                        İletişim
                    </Link>
                    <Link to="/support" className="hover:text-pink-600/70 transition-colors text-pink-600">
                        Yardım & Destek
                    </Link>
                </div>
            </div>
        </div>
    )
};
export default Information;