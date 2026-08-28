import React, { useEffect, useState } from "react";
import axios from "axios";
import Product from "./Product";

const Products = () => {
  const apiUrl ="http://localhost:3000/products"
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(apiUrl);
        console.log(response);
        setData(response.data);
      } catch (error) {
        console.log(error);
        setError(error.message);
      }
    };
    fetchData();
  }, []);
  if (error) return <p>Error;{error}</p>;
  if (!data || data.length == 0) {
    return <p>No data found</p>;
  }
 return (
  <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
    {data.map((p) => (
      <Product
        key={p._id}
        title={p.title}
        description={p.description}
        image={p.image}
        price={p.price}
      />
    ))}
  </div>
);}

export default Products;
