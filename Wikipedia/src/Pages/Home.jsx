import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import Main from "../Components/Main";
import Footer from "../Components/Footer";

function Home() {
    return (
        <>
        <Navbar/>
        <Hero/>
        <Main ishome={true}/>
        <Footer />
        </>
    )
}

export default Home;