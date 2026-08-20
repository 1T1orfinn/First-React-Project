import { Link } from "react-router-dom";

function Hero() {
    return (
        <div className="bg-gray-100 w-full h-[40vh] flex flex-row justify-evenly">
            <form className="bg-indigo-100 w-100 h-40 flex flex-col items-center justify-evenly m-auto rounded-2xl">
                <p className="font-bold">Wiki Rating Info</p>
                <Link to="/ratingsystem" className="bg-indigo-600 text-gray-100 w-70 h-15 text-center pt-4 hover:bg-indigo-700 hover:scale-110 rounded-md">View More</Link>
            </form>
            <form className="bg-indigo-100 w-100 h-40 flex flex-col items-center justify-evenly m-auto rounded-2xl">
                <p className="font-bold">Add A New Article</p>
                <Link to="/AddWikipediaArticle" className="bg-indigo-600 text-gray-100 w-70 h-15 text-center pt-4 hover:bg-indigo-700 hover:scale-110 rounded-md">Add Article</Link>
            </form>
        </div>
    )
}

export default Hero;