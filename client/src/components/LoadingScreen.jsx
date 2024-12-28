import velocityLogo from "../assets/pinkLogo.jpg";
const LoadingScreen = ()=>{
    return(
        <div className="w-full h-screen flex justify-center items-center bg-[#FF7FB7] text-5xl">
            <img
                className="w-52 animate-spin"
                src={velocityLogo} alt="imageLogo"/>
        </div>
    )
};
export default LoadingScreen;