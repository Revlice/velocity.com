import {Route,Routes} from 'react-router-dom';
import Home from "./pages/Home.jsx";
import Fashion from "./pages/categories/Fashion.jsx";
import Electronic from "./pages/categories/Electronic.jsx";
import Login from "./form/Login.jsx";
import Signup from "./form/Signup.jsx";
import About from "./pages/About.jsx";
import Faq from "./pages/Faq.jsx";
import Contact from "./pages/Contact.jsx";

function App(){
    return(
        <>
            <Routes>
                {/*home page*/}
                <Route path="/" element={<Home/>}/>
                {/*categories*/}
                <Route path="/moda" element={<Fashion/>} />
                <Route path="/elektronik" element={<Electronic/>} />
                <Route path="/evyasam" element={<Fashion/>} />
                <Route path="/annebebek" element={<Fashion/>} />
                <Route path="/kozmetikvekiseselbakim" element={<Fashion/>} />
                <Route path="/mücevhervesaat" element={<Fashion/>} />
                <Route path="/sporoutdoor" element={<Fashion/>} />
                <Route path="/eglence" element={<Fashion/>} />
                <Route path="/otomotivmotosiklet" element={<Fashion/>} />
                {/*form pages*/}
                <Route path="/login" element={<Login/>} />
                <Route path="/signup" element={<Signup/>} />
                {/*information.jsx kısmı */}
                <Route path="/faq" element={<Faq/>}/>
                <Route path="/about" element={<About/>}/>
                <Route path="/contact" element={<Contact/>}/>
            </Routes>
        </>
    )
};
export default App;
