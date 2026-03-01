



// // import { useState } from "react";
// import { useForm } from "react-hook-form";
// // import { data } from "react-router-dom";

// const AddProducts = () => {


// const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm()



// //   const [formData, setFormData] = useState({
// //     title: "",
// //     price: "",
// //     category: "",
// //     image: "",
// //     description: "",
// //   });

// //   const categories = [
// //     "men's clothing",
// //     "women's clothing",
// //     "jewelery",
// //     "electronics",
// //   ];

// //   const handleChange = (e) => {
// //     setFormData({
// //       ...formData,
// //       [e.target.name]: e.target.value,
// //     });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

//     // try {
//     //   const response = await fetch("https://fakestoreapi.com/products", {
//     //     method: "POST",
//     //     headers: {
//     //       "Content-Type": "application/json",
//     //     },
//     //     body: JSON.stringify(formData),
//     //   });

//     //   if (!response.ok) {
//     //     throw new Error("Something went wrong");
//     //   }

//     //   const data = await response.json();
//     //   console.log("Added:", data);

//     //   alert("Product Added Successfully ✅");

//     //   // form reset হবে কিন্তু page থাকবে
//     //   setFormData({
//     //     title: "",
//     //     price: "",
//     //     category: "",
//     //     image: "",
//     //     description: "",
//     //   });

//     // } catch (error) {
//     //   console.error("Error:", error);
//     //   alert("Failed to add product ❌");
//     // }

//     const onSubmit = (data) => {
//         console.log("data", data);
//     }


//   return (
//     <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
//       <div className="w-full max-w-3xl bg-white shadow-xl rounded-3xl p-10">

//         <h2 className="text-3xl font-bold text-indigo-600 mb-8 text-center">
//           Add New Product
//         </h2>

//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

//           <div>
//             <label className="block mb-2 font-medium">Product Title</label>
//             <input
//               type="text"
//               name="title"
//             //   value={formData.title}
//             //   onChange={handleChange}
//               className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
//               required
//             />
//           </div>

//           <div className="grid md:grid-cols-2 gap-6">
//             <div>
//               <label className="block mb-2 font-medium">Price ($)</label>
//               <input
//                 type="number"
//                 name="price"
//                 // value={formData.price}
//                 // onChange={handleChange}
//                 className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block mb-2 font-medium">Category</label>
//               <select
//                 name="category"
//                 // value={formData.category}
//                 // onChange={handleChange}
//                 className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
//                 required
//               >
//                 <option value="">Select Category</option>
//                 {/* {categories.map((cat, index) => (
//                   <option key={index} value={cat}>
//                     {cat}
//                   </option>
//                 ))} */}
//               </select>
//             </div>
//           </div>

//           <div>
//             <label className="block mb-2 font-medium">Image URL</label>
//             <input
//               type="text"
//               name="image"
//             //   value={formData.image}
//             //   onChange={handleChange}
//               className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
//               required
//             />
//           </div>

//           <div>
//             <label className="block mb-2 font-medium">Description</label>
//             <textarea
//               name="description"
//             //   value={formData.description}
//             //   onChange={handleChange}
//               rows="4"
//               className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-lg font-semibold transition"
//           >
//             Add Product
//           </button>

//         </form>
//       </div>
//     </div>
    
//   );
// };

// export default AddProducts;




// import { yupResolver } from "@hookform/resolvers/yup";
// import { useForm } from "react-hook-form";

// import * as yup from "yup"

// const schema = yup
//   .object({
   
//     title: yup.string().required("title is required"),
//     Price: yup.number().required("Price is required"),                
//     category: yup.string().required("Category is required"),
//     image: yup.string().required("Image is required"),
//     description:yup.string().required("description is required"),
//   })
//   .required()


// const AddProducts = () => {

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//   }
    
//   );

//   const onSubmit = (data) => {
//     console.log("Form Data:", data);
//   };




//  try {
//       const response = await fetch("https://fakestoreapi.com/products", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) {
//         throw new Error("Something went wrong");
//       }

//       const data = await response.json();
//       console.log("Added:", data);

//       alert("Product Added Successfully ✅");

//       setFormData({
//         title: "",
//         price: "",
//         category: "",
//         image: "",
//         description: "",
//       });

//     } catch (error) {
//       console.error("Error:", error);
//       alert("Failed to add product ❌");
//     }


//   return (
//     <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
//       <div className="w-full max-w-3xl bg-white shadow-xl rounded-3xl p-10">

//         <h2 className="text-3xl font-bold text-indigo-600 mb-8 text-center">
//           Add New Product
//         </h2>

//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

//           <div>
//             <label className="block mb-2 font-medium">Product Title</label>
//             <input
//               type="text"
//               {...register("title", { required: "Title is required" })}
//               className="w-full border rounded-xl px-4 py-3"
//             />
//             {errors.title && <p className="text-red-500">{errors.title.message}</p>}
//           </div>

//           <div className="grid md:grid-cols-2 gap-6">
//             <div>
//               <label className="block mb-2 font-medium">Price ($)</label>
//               <input
//                 type="number"
//                 {...register("price", { required: "Price is required" })}
//                 className="w-full border rounded-xl px-4 py-3"
//               />
//               {errors.price && <p className="text-red-500">{errors.price.message}</p>}
//             </div>

//             <div>
//               <label className="block mb-2 font-medium">Category</label>
//               <select
//                 {...register("category", { required: "Category is required" })}
//                 className="w-full border rounded-xl px-4 py-3 bg-white"
//               >
//                 <option value="">Select Category</option>
//                 <option value="men">Men</option>
//                 <option value="women">Women</option>
//                 <option value="electronics">Electronics</option>
//               </select>
//               {errors.category && <p className="text-red-500">{errors.category.message}</p>}
//             </div>
//           </div>

//           <div>
//             <label className="block mb-2 font-medium">Image URL</label>
//             <input
//               type="text"
//               {...register("image", { required: "Image URL is required" })}
//               className="w-full border rounded-xl px-4 py-3"
//             />
//             {errors.image && <p className="text-red-500">{errors.image.message}</p>}
//           </div>

//           <div>
//             <label className="block mb-2 font-medium">Description</label>
//             <textarea
//               {...register("description", { required: "Description is required" })}
//               rows="4"
//               className="w-full border rounded-xl px-4 py-3"
//             />
//             {errors.description && <p className="text-red-500">{errors.description.message}</p>}
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-indigo-600 text-white py-3 rounded-xl text-lg font-semibold"
//           >
//             Add Product
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddProducts;





import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  price: yup
    .number()
    .typeError("Price must be a number")
    .required("Price is required"),
  category: yup.string().required("Category is required"),
  image: yup.string().required("Image is required"),
  description: yup.string().required("Description is required"),
});

const AddProducts = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await fetch("https://fakestoreapi.com/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      const result = await response.json();
      console.log("Added:", result);

      alert("Product Added Successfully");

      reset(); 

    } catch (error) {
      console.error("Error:", error);
      alert("Failed to add product ");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-3xl p-10">

        <h2 className="text-3xl font-bold text-indigo-600 mb-8 text-center">
          Add New Product
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

          <div>
            <label className="block mb-2 font-medium">Product Title</label>
            <input
              type="text"
              {...register("title")}
              className="w-full border rounded-xl px-4 py-3"
            />
            {errors.title && <p className="text-red-500">{errors.title.message}</p>}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 font-medium">Price ($)</label>
              <input
                type="number"
                {...register("price")}
                className="w-full border rounded-xl px-4 py-3"
              />
              {errors.price && <p className="text-red-500">{errors.price.message}</p>}
            </div>

            <div>
              <label className="block mb-2 font-medium">Category</label>
              <select
                {...register("category")}
                className="w-full border rounded-xl px-4 py-3 bg-white"
              >
                <option value="">Select Category</option>
                <option value="men's clothing">Men</option>
                <option value="women's clothing">Women</option>
                <option value="electronics">Electronics</option>
              </select>
              {errors.category && <p className="text-red-500">{errors.category.message}</p>}
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">Image URL</label>
            <input
              type="text"
              {...register("image")}
              className="w-full border rounded-xl px-4 py-3"
            />
            {errors.image && <p className="text-red-500">{errors.image.message}</p>}
          </div>

          <div>
            <label className="block mb-2 font-medium">Description</label>
            <textarea
              {...register("description")}
              rows="4"
              className="w-full border rounded-xl px-4 py-3"
            />
            {errors.description && <p className="text-red-500">{errors.description.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-xl text-lg font-semibold"
          >
            Add Product
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddProducts;