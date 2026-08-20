import { useState, useEffect } from "react";
import SingleArticle from "./SingleArticle";

function Main({ishome}) {
    const [articles, setArticle] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchArticles() {
            try {
                const res = await fetch("http://localhost:8000/articles")
                const data = await res.json();
                ishome? setArticle(data.slice(0,4)) : setArticle(data) ;
            } catch( err ) {
                console.error(err);
            } finally {
                setLoading(false)
            }
        }
        fetchArticles();
    }, [])

    const bgColor = ishome ? "bg-gray-100" : "bg-gray-100"; 
  

  return (
    <div className={bgColor}>
      <div className="grid grid-cols-2 gap-y-4 gap-x-95 p-4 min-h-[80vh] w-[80vw]  pb-12">
        {articles.map((artic) => (
          <SingleArticle key={artic.id} obj={artic} className="p-4 rounded-md shadow" />
        ))}
      </div>
    </div>
  );
}

export default Main;