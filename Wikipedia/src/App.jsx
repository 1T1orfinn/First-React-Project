import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Account from "./Pages/Account";
import AddWikipediaArticle from "./Pages/AddWikipediaArticle";
import Home from "./Pages/Home";
import AllArticles from "./Pages/AllArticles";
import ArticlePage from "./Pages/ArticlePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/AllArticles" element={<AllArticles />} />
        <Route path="/Account" element={<Account />} />
        <Route path="/AddWikipediaArticle" element={<AddWikipediaArticle />} />
        <Route path="/AllArticles/:id" element={<ArticlePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;