import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  return (


<Link to={`/blog/${blog.slug}`}>

    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 hover:shadow-2xl transition duration-300">

      {/* Image */}
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-52 object-cover"
      />

      {/* Content */}
      <div className="p-5">
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          {blog.title}
        </h2>

        <p className="text-gray-600 text-sm mb-4">
          {blog.shortDescription}
        </p>

        {/* Footer */}
        <div className="flex justify-between items-center">
          <span className="text-gray-500 text-sm">
            {blog.author || "Unknown"}
          </span>

          <button className="bg-blue-600 text-white px-4 py-2 text-sm rounded-lg hover:bg-blue-700">
            Read More →
          </button>
        </div>
      </div>
    </div>

</Link>

  );
};

export default BlogCard;





