import React from "react";
import { useForm } from "react-hook-form";

const AddProduct = () => {
  const { register, handleSubmit, reset, setValue, watch } = useForm();

  const callBackend = async (data) => {
    const url = "http://localhost:3000/products";
    try {
      //follow this format for all method except GET
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error("Failed to add Product");
      }
      alert("Product Added");
      reset();
    } catch (error) {
      console.error(error.message);
      alert("Error adding product");
    }
  };
  const generateDescription = async () => {
    const title = watch("title");
    const keywords = watch("keywords");
    if (!title) {
      alert("Enter a product title");
      return;
    }
    try {
      const response = await fetch(
        "http://localhost:3000/products/generate-description",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ productName: title, keywords }),
        },
      );
      const data = await response.json();
      setValue("description", data.description);
    } catch (error) {
      console.error(error.message);
      alert(error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        className="bg-white p-6 rounded-lg shadow-md w-100 space-y-4"
        onSubmit={handleSubmit(callBackend)}
      >
        <input
          type="text"
          {...register("title")}
          placeholder="Title"
          className="w-full border p-2 rounded-2xl"
        />
        <input
          type="number"
          {...register("price")}
          placeholder="Price"
          className="w-full border p-2 rounded-2xl"
        />
        <input
          type="text"
          {...register("image")}
          placeholder="Product Image"
          className="w-full border p-2 rounded-2xl"
        />
        <input
          type="text"
          {...register("keywords")}
          placeholder="Keywords (eg. trendy,waterproof)"
          className="w-full border p-2 rounded-2xl"
        />
        <button
          type="button"
          className="bg-amber-300 w-full py-2 rounded text-black hover:scale-102 border"
          onClick={generateDescription}
        >
          Generate Description With AI
        </button>
        <textarea
          {...register("description")}
          placeholder="Description"
          className="w-full py-2 rounded h-24 border-2"
        />
        <button className="w-full bg-indigo-600 hover:bg-indigo-900 text-white py-2 rounded">
          ADD PRODUCT
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
