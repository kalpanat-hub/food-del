//creating react component
import React, { useContext, useState } from "react";
//Used to apply cart page styles
import "./Cart.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
//create cart components 
const Cart = () => {
// select item , food list, remove card 
  const { cartItems, food_list, removeFromCart, getTotalCartAmount } = useContext(StoreContext);
// use move between pages 
  const navigate = useNavigate();
// to store coupon and discount
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  //when we apply coupon 50% discount else invalid
  const applyCoupon = () => {
    if (coupon === "FOOD50") {
      setDiscount(50);
    } else {
      alert("Invalid Coupon");
    }
  };

  return (
    <div className="cart">

      <div className="cart-items">

        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantiy</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        <br />
        <hr />
        
        {food_list.map((item, index) => {
          // shows only selected cart itm
          if (cartItems[item._id] > 0) {
            return (
              <div key={index}>

                <div className="cart-items-title cart-items-item">

                  <img src={item.image} alt="" />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>${item.price * cartItems[item._id]}</p>
                  <p onClick={() => removeFromCart(item._id)} className="cross">x</p>

                </div>

                <hr />
              </div>
            );
          }
        })}

      </div>

      <div className="cart-bottom">

        <div className="cart-total">

          <h2>Cart Totals</h2>

          <div>

            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>

            <hr />

            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>

            <hr />

            <div className="cart-total-details">
              <p>Discount</p>
              <p>${discount}</p>
            </div>

            <hr />
            
            <div className="cart-total-details">
              <b>Total</b>
              <b>
                ${getTotalCartAmount() === 0
                  ? 0
                  : getTotalCartAmount() + 2 - discount}
              </b>
            </div>

          </div>

          <button onClick={() => navigate("/payment")}>
            PROCEED TO PAY
          </button>

        </div>

        <div className="cart-promocode">

          <p>If you have a promo code, Enter it here</p>

          <div className="cart-promocode-input">

            <input
              type="text"
              placeholder="promo code"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
            />

            <button onClick={applyCoupon}>
              Submit
            </button>

          </div>

        </div>

      </div>

      {/*  RECOMMENDED SECTION ADDED */}
      <div className="recommended-section">

        <h2>Recommended For You</h2>

        <div className="recommended-items">

          <div
            className="recommended-card"
            onClick={() => {
              localStorage.setItem("selectedCategory", "Cake");
              navigate('/');
            }}
          >
            <h3>Vegan Cake</h3>
            <p>Based on your interest in bakery items</p>
          </div>

          <div
            className="recommended-card"
            onClick={() => {
              localStorage.setItem("selectedCategory", "Cake");
              navigate('/');
            }}
          >
            <h3>Cup Cake</h3>
            <p>Popular among customers</p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Cart;