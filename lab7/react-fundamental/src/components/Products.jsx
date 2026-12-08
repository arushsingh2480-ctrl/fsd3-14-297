import { useState, useEffect } from "react";

const Products = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {

        const fetchProducts = async () => {
            try {
                const res = await fetch("https://dummyjson.com/products");
                const data = await res.json();
                setProducts(data.products);
            }
            catch (error) {
                console.log(error);
            }
        };

        fetchProducts();

    }, []);

    return (
        <div>
            <h1>Products</h1>

            {products.map((product) => (
                <p key={product.id}>
                    {product.title}
                </p>
            ))}
        </div>
    );
};

export default Products;