import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

const Home = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);



  const fetchLatestProducts = async () => {

    try {

      const res = await fetch("/api/products/latest", {
        headers: {
          "Cache-Control": "no-cache"
        }
      });


      const data = await res.json();


      if(Array.isArray(data)){

        setProducts(data);

      }else{

        setProducts([]);

      }


    } catch(error){

      console.error("Products fetch error:", error);

    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {

    fetchLatestProducts();

  }, []);



  return (

    <div className="home-container">

  <div className="hero-banner">

    <h1>
      Shop Smarter, Live Better
    </h1>

    <p>
      Discover premium products, unbeatable deals, and everything you need — all in one place.
    </p>

  </div>


  <section>

    <h2>
      Latest Products
    </h2>

    {
      loading ? (

        <div>
          Loading products...
        </div>

      ) : (

        <div className="product-grid">

          {
            products.map((product)=>(

              <ProductCard
                key={product._id}
                product={product}
              />

            ))
          }

        </div>

      )
    }

  </section>

</div>

  );

};


export default Home;