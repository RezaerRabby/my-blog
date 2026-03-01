import { useEffect, useState } from "react";
import BlogCard from "./blogCard";

const Blog = () => {

    const [blog, setBlog] = useState([]);

useEffect(() => {

  const fetchData = () => {

    fetch('https://api.techqul.com/v1/blog')
      .then((res) => res.json())
      .then((data) => {
        console.log(data);        
        setBlog(data.data);       
      });

  };

  fetchData();

}, []);

    return (                          
        <div className="container mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {/* {
            blog && blog.length > 0 &&
            blog.map((blog) => <BlogCard blog={blog} />
        )} */}

        {/* {blog && blog.length > 0 &&
        blog.map(blog => (
        <Blog key={blog._id} blog={blog} />
       ))
       } */}


       {/* {
        blog.map((blog, index) => (
  <BlogCard key={index} blog={blog} />
))
       } */}

       {
        blog.map(blog => (
        <BlogCard key={blog.id} blog={blog} />
        ))
       }


        </div>


      
  // <div className="container mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
  //   {blog && blog.length > 0 &&
  //     blog.map(blog => <BlogCard key={blog._id} blog={blog} />)}
  // </div>

    );
};
export default Blog;












































