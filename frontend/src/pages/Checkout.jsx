import React, { useState, useContext } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { clearCart } from "../redux/cartSlice";

const Checkout = () => {
  const { user } = useContext(AuthContext);

  const cartItems = useSelector((state) => state.cart.cartItems);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: "",
    street: "",
    city: "",
    postalCode: "",
    country: "",
  });


  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );


  const placeOrder = async () => {
    try {

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({

          items: cartItems,

          totalAmount: totalPrice,

          address: address,

          paymentMethod: "COD",

          paymentStatus: "Pending"

        }),
      });


      const data = await response.json();


      if (response.ok) {

        alert("Order placed successfully!");

        dispatch(clearCart());

        navigate("/ordersuccess");


      } else {

        alert(data.message || "Order failed");

      }


    } catch (error) {

      console.log(error);

      alert("Something went wrong while placing order");

    }
  };



  const handleSubmit = (e) => {

    e.preventDefault();


    if (!user) {

      alert("Please login first");

      navigate("/login");

      return;

    }


    placeOrder();

  };



  return (

    <div className="checkout-container">

      <h2>Checkout</h2>


      <div className="checkout-content">


        <form
          onSubmit={handleSubmit}
          className="shipping-form"
        >


          <h3>Shipping Address</h3>


          <input
            type="text"
            placeholder="Full Name"
            value={address.fullName}
            required
            onChange={(e) =>
              setAddress({
                ...address,
                fullName: e.target.value
              })
            }
          />


          <input
            type="text"
            placeholder="Street"
            value={address.street}
            required
            onChange={(e) =>
              setAddress({
                ...address,
                street: e.target.value
              })
            }
          />


          <input
            type="text"
            placeholder="City"
            value={address.city}
            required
            onChange={(e) =>
              setAddress({
                ...address,
                city: e.target.value
              })
            }
          />


          <input
            type="text"
            placeholder="Postal Code"
            value={address.postalCode}
            required
            onChange={(e) =>
              setAddress({
                ...address,
                postalCode: e.target.value
              })
            }
          />


          <input
            type="text"
            placeholder="Country"
            value={address.country}
            required
            onChange={(e) =>
              setAddress({
                ...address,
                country: e.target.value
              })
            }
          />



          <div className="checkout-summary">

            <h4>
              Total to Pay: ₹{totalPrice.toFixed(2)}
            </h4>


            <button
              type="submit"
              className="btn"
            >
              Place Order (COD)
            </button>


          </div>


        </form>


      </div>


    </div>

  );
};


export default Checkout;