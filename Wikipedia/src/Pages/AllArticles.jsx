import Main from "../Components/Main";
import Navbar from "../Components/Navbar";

function AllArticles() {
    return (
        <>
            <Navbar/>
            <Main ishome={false} />
        </>
    )
}

export default AllArticles;