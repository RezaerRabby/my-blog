


import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const SingleBlogCard = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.techqul.com/v1/blog/${slug}`)
    
      .then((res) => res.json())
      .then((data) => {
        const blogData = data.data ? data.data : data;
        setBlog(blogData);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });

  }, [slug]);
  
  console.log("blog", blog)

  if (loading) {
    return <h2 className="text-center mt-20 text-xl">Loading...</h2>;
  }

  if (!blog) {
    return <h2 className="text-center mt-20 text-xl">Blog Not Found</h2>;
  }

  const imageUrl = blog.image
    ? blog.image.startsWith("http")
      ? blog.image
      : `https://api.techqul.com/uploads/${blog.image}`

      : "https://placehold.co/800x400";

  return (

    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden">

        {/* Big Image */}
        <img
          src={imageUrl}
          alt={blog.title}
          className="w-full h-96 object-cover"
        />

        {/* Content */}
        <div className="p-8 space-y-5">

          <h1 className="text-3xl font-bold text-gray-800">
            {blog.title}
          </h1>

          <p className="text-gray-500">
            By {blog.author || "Unknown"}
          </p>

          <p className="text-gray-700 leading-relaxed">
            {blog.shortDescription}
          </p>

          <div
            className="text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Buttons */}
          <div className="flex gap-4 pt-6">
            <button
              onClick={() => navigate(`/blog/update/${slug}`)}
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl"
            >
              Update
            </button>

            <button
              onClick={async () => {
                const confirmDelete = window.confirm("Delete this blog?");
                if (!confirmDelete) return;

                await fetch(`https://api.techqul.com/blog/${slug}`, {
                  method: "DELETE",
                });

                navigate("/blog");
              }}
              className="flex-1 bg-red-600 text-white py-3 rounded-xl"
            >
              Delete
            </button>
          </div>

        </div>
      </div>
    </div>

  );
};

export default SingleBlogCard;





