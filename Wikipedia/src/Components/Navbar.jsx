import { Link } from "react-router-dom";
import { AiFillAliwangwang } from "react-icons/ai";


function Navbar() {
    return (
        <div className="flex flex-row justify-between items-center bg-indigo-300 h-[10vh]">
            <Link to="/"><AiFillAliwangwang size={40} className="hover:scale-110 hover:text-red-700"/></Link> 
            <div className="flex flex-row mr-2">
                <Link className="mr-5 bg-indigo-300 hover:bg-gray-900 hover:text-gray-100 rounded-xs w-14 h-7 text-center" to="/">Home</Link>
                <Link className="mr-5 bg-indigo-300 hover:bg-gray-900 hover:text-gray-100 rounded-xs w-17 h-7 text-center" to="/Account">Account</Link>
                <Link className="mr-5 bg-indigo-300 hover:bg-gray-900 hover:text-gray-100 rounded-xs w-30 h-7 text-center" to="/AddWikipediaArticle">Add Wiki Article</Link>
                <Link className="mr-4 bg-indigo-300 hover:bg-gray-900 hover:text-gray-100 rounded-xs w-18 h-7 text-center" to="/AllArticles">Wikkkiii</Link>
            </div>
        </div>
    )
}

export default Navbar;