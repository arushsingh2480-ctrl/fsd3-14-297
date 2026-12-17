import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();

        setProducts(data.products);
        console.log(data.products);
      } catch (error) {
        console.log("Error:", error);
      }
    };

    loadProducts();
  }, []);

  return (
  <div className="min-h-screen bg-gray-100 p-6">

    <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
      Total {products.length} Products Found
    </h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

      {products.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl hover:-translate-y-2 transition duration-300"
        >

          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-48 object-contain"
          />

          <h2 className="text-xl font-bold text-gray-800 mt-4">
            {item.title}
          </h2>

          <p className="text-gray-500 text-sm mt-2 line-clamp-3">
            {item.description}
          </p>

          <h3 className="text-yellow-500 font-semibold mt-3">
            ⭐ {item.rating}
          </h3>

          <h2 className="text-2xl font-bold text-green-600 mt-2">
            ${item.price}
          </h2>

          <button className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-800 cursor-pointer">
            Add to Cart
          </button>

        </div>
      ))}

    </div>
  </div>
);
};
export default Products;