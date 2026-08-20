import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function SingleArticle({obj, standAlone = false}) {

    const [mainColor, setMainColor] = useState("");
    const [secondaryColor, setSecondaryColor] = useState("");
    const searchNumber = obj.peopleSearched;
    
    useEffect(() => {
        if (searchNumber >= 0 && searchNumber < 100) {
            setMainColor("bg-amber-700");
            setSecondaryColor("hover:bg-amber-800");
        } else if (searchNumber >= 100 && searchNumber < 200) {
            setMainColor("bg-slate-400");
            setSecondaryColor("hover:bg-slate-500");
        } else if (searchNumber >= 200 && searchNumber < 500) {
            setMainColor("bg-yellow-300");
            setSecondaryColor("hover:bg-yellow-400");
        }  else if (searchNumber >= 500 && searchNumber < 2000) {
            setMainColor("bg-cyan-300");
            setSecondaryColor("hover:bg-cyan-400");
        } else {
            setMainColor("bg-purple-900");
            setSecondaryColor("hover:bg-purple-1000");
        }

    }, [searchNumber]);

    if(standAlone) {
        return (
            <div className={`cursor-pointer ${mainColor} flex flex-col items-center gap-6 p-2 rounded-xl w-[85vw] h-[75vh] mt-15`}>
                <h1 className="text-4xl mx-auto mt-2 font-bold ">{obj.title}</h1>
                <hr />
                <p>{obj.text}</p>
                <p>Amount of words: {obj.textSummary}</p>
                <p>People Searched the same: {obj.peopleSearched}</p>
            </div>
        )
    }

    return (
        <Link to={`/AllArticles/${obj.id}`}>
            <div className={`cursor-pointer ${mainColor} ${secondaryColor} hover:scale-105 flex flex-col gap-6 p-2 rounded-xl w-[45vw]`}>
                <h1 className="text-4xl mx-auto mt-2 font-bold ">{obj.title}</h1>
                <hr></hr>
                <p>{obj.text}</p>
                <p>Amount of words: {obj.textSummary}</p>
                <p>People Searched the same: {obj.peopleSearched}</p>
            </div>
        </Link>
    )
}

export default SingleArticle;