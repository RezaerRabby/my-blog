












import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const UpdateBlog = () => {
  const { id } = useParams();   
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: "",
    // diyechi id
    title: "",
    author: "",
    shortDescription: "",
    content: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`https://api.techqul.com/v1/blog/${id}`);
        const data = await res.json();
        const blogData = data.data || data;

        setFormData({ 
          id : blogData.id || "",
          title: blogData.title || "",
          author: blogData.author || "",
          shortDescription: blogData.shortDescription || "",
          content: blogData.content || "",
        });
          console.log("formData",formData)


      } catch (error) {
        console.log("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Update
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`https://api.techqul.com/v1/blog/${formData.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log("Updated Data:", data);   

      alert("Blog Updated Successfully");
      // navigate(`/blog/${id}`);
    } catch (error) {
      console.log("Update Error:", error);
    }
  };

  // Delete
  const handleDelete = async () => {
    try {
      const res = await fetch(`https://api.techqul.com/v1/blog/${formData.id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      console.log("Deleted Data:", data);  

      alert("Blog Deleted Successfully");
      navigate("/blog");
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleUpdate}
        className="bg-white p-8 rounded shadow w-full max-w-lg space-y-4"
      >
        <h2 className="text-xl font-bold text-center">Update Blog</h2>

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Title"
          className="w-full border p-2"
        />

        <input
          name="author"
          value={formData.author}
          onChange={handleChange}
          placeholder="Author"
          className="w-full border p-2"
        />

        <textarea
          name="shortDescription"
          value={formData.shortDescription}
          onChange={handleChange}
          placeholder="Short Description"
          className="w-full border p-2"
        />

        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          placeholder="Content"
          className="w-full border p-2"
        />

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2"
          >
            Update Blog
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="flex-1 bg-red-600 text-white py-2"
          >
            Delete Blog
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateBlog;