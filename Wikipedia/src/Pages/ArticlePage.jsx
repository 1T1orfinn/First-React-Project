import Navbar from "../Components/Navbar";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import SingleArticle from "../Components/SingleArticle";

function ArticlePage() {
    const { id } = useParams();

    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        async function fetchArticle() {
            try {
                const res = await fetch(`http://localhost:8000/articles/${id}`);
                
                if (!res.ok) {
                    throw new Error("Article not found");
                }

                const data = await res.json();
                setArticle(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchArticle();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (!article) return <div>Article not found!</div>;

    return (
        <>
            <Navbar />
            <div className="flex justify-center items-center h-[80vh]">
                <SingleArticle obj = {article} standAlone={true} />
            </div>
            
        </>
    );
}

export default ArticlePage;