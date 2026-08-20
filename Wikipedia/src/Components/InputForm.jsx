import { useState } from "react";



function InputForm() {
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        const newArtcile = {
            title: title,
            text: text,
            textSummary : text.split(/\s+/).length,
            peopleSearched : 0,
        };

        try {
            const res = await fetch("http://localhost:8000/articles", {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(newArtcile),
            });
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <form 
            className="w-[80vw] h-[82vh] m-auto bg-red-100 mt-5 p-3 rounded-md"
            onSubmit={handleSubmit} >
            <h1 className="text-center font-semibold">Fill All The Requaerments</h1>
            <hr/>
            <label className="">Title:</label><br></br>
            <input 
                required
                value={title} 
                type="text" 
                className="p-2 bg-indigo-200 hover:bg-indigo-300 hover:scale-101 w-[78vw] mt-1 mb-2 rounded-xs" 
                placeholder="Title..." 
                onChange={(e) => setTitle(e.target.value)} 
            />
            <label className="">Text:</label><br></br>
            <textarea 
                required
                value={text}
                className="bg-indigo-200 hover:bg-indigo-300 hover:scale-101 mt-1 mb-2 rounded-xs p-2 w-[78vw] h-[50vh]" 
                placeholder="Text..."
                onChange={(e) => setText(e.target.value)}
            ></textarea>
            <button 
                className="cursor-pointer hover:bg-indigo-300 hover:scale-105 block bg-indigo-200 m-auto w-50 h-12 font-bold mx-auto" 
                type="submit"
            >Submit</button>
        </form>
    )
}

export default InputForm;