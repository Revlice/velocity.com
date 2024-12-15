import Sidebar from './Sidebar.jsx';
import Products from './Products.jsx';
const Main = ()=>{

    return(
        <div className="w-full h-auto bg-white">
            <div className="container mx-auto px-4 sm:px-8 md:px-16 lg:px-40 flex justify-between h-auto py-4">
                <Sidebar/>
                <Products/>
            </div>
        </div>
    )
};
export default Main;