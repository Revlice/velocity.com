import Header from '../components/Header.jsx';
import Information from '../components/Information.jsx';
import Categories from '../components/Categories.jsx';
import Main from "../components/Main.jsx";
import Footer from "../components/Footer.jsx";
import Advert from "../components/Advert.jsx";
const Home = ()=>{
    return(
        <>
            <Information/>
            <Header/>
            <Categories/>
            <Main/>
            <Advert/>
            <Footer/>
        </>
    )
};
export default Home;