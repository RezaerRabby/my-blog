


import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./assets/component/Home";
import Blog from "./assets/component/Blog";
import SingleBlogCard from "./assets/component/SingleBlogCard";
import UpdateBlog from "./assets/component/UpdateBlog";
import AddProducts from "./assets/component/AddProducts";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<SingleBlogCard />} />
        <Route path="/blog/update/:id" element={<UpdateBlog />} />
        <Route path="AddProducts" element={<AddProducts />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;



























