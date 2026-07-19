import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "../styles/product.css";

const Shop = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");



  const fetchProducts = async () => {

    try {

      const res = await fetch("/api/products?refresh=true");

      const data = await res.json();


      if (Array.isArray(data)) {

        setProducts(data);

      } else {

        setProducts([]);

      }


    } catch (error) {

      console.error("Error fetching products:", error);

    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {

    fetchProducts();

  }, []);




  const filteredProducts = products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );



  return (

    <div className="shop-container">


      <h2>
        All Products
      </h2>



      <input

        type="text"

        placeholder="Search products..."

        value={search}

        onChange={(e) => setSearch(e.target.value)}

        className="search-bar"

      />



      {
        loading ? (

          <div>
            Loading products...
          </div>


        ) : filteredProducts.length === 0 ? (


          <div>
            No products found.
          </div>


        ) : (


          <div className="product-grid">


            {
              filteredProducts.map((product) => (

                <ProductCard

                  key={product._id}

                  product={product}

                />

              ))
            }


          </div>


        )
      }



    </div>

  );

};


export default Shop;