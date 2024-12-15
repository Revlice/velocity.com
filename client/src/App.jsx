import {Route,Routes} from 'react-router-dom';
import Home from "./pages/Home.jsx";
import Fashion from "./pages/categories/Fashion.jsx";
import Electronic from "./pages/categories/Electronic.jsx";

function App(){
    return(
        <>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/moda" element={<Fashion/>} />
                <Route path="/elektronik" element={<Electronic/>} />
                <Route path="/evyasam" element={<Fashion/>} />
                <Route path="/annebebek" element={<Fashion/>} />
                <Route path="/kozmetikvekiseselbakim" element={<Fashion/>} />
                <Route path="/mücevhervesaat" element={<Fashion/>} />
                <Route path="/sporoutdoor" element={<Fashion/>} />
                <Route path="/eglence" element={<Fashion/>} />
                <Route path="/otomotivmotosiklet" element={<Fashion/>} />
            </Routes>
        </>
    )
};
export default App;
