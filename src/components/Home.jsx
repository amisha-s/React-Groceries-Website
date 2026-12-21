import React, { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Category from "./Category";
import Values from "./Values";
// import Products from './Products'
import Products from "./Products.jsx";
import Discount from "./Discount.jsx";
import Process from "./Process.jsx";
import Testimonial from "./Testimonial.jsx";
import Footer from "./Footer.jsx";
import Cart from "./Cart.jsx";
import Wishlist from "./Wishlist.jsx";

const Home = () => {
  const [showCart, setShowCart] = useState(false);
  const [addToCartItems, setAddToCartItems] = useState([]);
  const [addToWishlist,setAddWishlist] =useState([])
  const [showWishlist,setShowWishlist]=useState(false);


  const addToCart = (product) => {
    const duplicateElement = addToCartItems.find(
      (item) => item.id == product.id,
    );
    if (duplicateElement) {
      alert("Product Already exists");
      return;
    }
    setAddToCartItems((previousItems) => [...previousItems, {...product , quantity:1}]);
  };

  const calculateSubTotal=addToCartItems.reduce((acc,item)=>acc + item.price * item.quantity,0)
  const handleAddition=(product)=>{
    setAddToCartItems(addToCartItems.map((item)=>item.id == product.id ? {...item ,quantity: item.quantity + 1}:item))

  }
  const handleDeletion=(product)=>{
    setAddToCartItems(addToCartItems.map((item)=>item.id == product.id && item.quantity >1 ? {...item, quantity:item.quantity - 1}:item))
  }

  const deleteCartItems = (item) => {
    setAddToCartItems(addToCartItems.filter((product)=>product.id!== item.id))
  };
const wishlist = (product) => {
  setAddWishlist((prev) => [...prev, product]);
};

   const totalItems = addToCartItems.reduce((acc, item) => acc + item.quantity, 0);
  const calculateShipping=totalItems * 2;
  const orderTotal=calculateShipping+calculateSubTotal;
  return (
    <div>
      <Navbar setShowCart={setShowCart} setShowWishlist={setShowWishlist} />
      <Hero />
      <Category />
      <Values />
      <Products addToCart={addToCart} wishlist={wishlist} />
      <Discount />
      <Process />
      <Testimonial />
      <Cart
        showCart={showCart}
        setShowCart={setShowCart}
        addToCartItems={addToCartItems}
        deleteCartItems={deleteCartItems}
        handleAddition={handleAddition}
        handleDeletion={handleDeletion}
        calculateSubTotal={calculateSubTotal}
        calculateShipping={calculateShipping}
        orderTotal={orderTotal}
      />
      <Footer />
      <Wishlist setShowWishlist={setShowWishlist} showWishlist={showWishlist} addToWishlist={addToWishlist}/>
    </div>
  );
};

export default Home;
