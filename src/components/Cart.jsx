import React from "react";
import Cheese from "../assets/cheese.png";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";

const Cart = ({showCart , setShowCart , addToCartItems ,deleteCartItems,handleAddition , handleDeletion,calculateSubTotal,calculateShipping, orderTotal}) => {
    console.log(addToCartItems)
  return (
    <section>
      <div className={` z-60 full bg-gray-100 right-0 bottom-0 top-0 w-[350px] flex flex-col justify-between ${showCart ? 'fixed': 'hidden'}`} >
        <h1 className="text-3xl text-center mt-5">Your Cart</h1>
        <div className="flex-1 mt-10 gap-3 flex flex-col">
         {
            addToCartItems.map((item)=>{
                return(
                     <div className="bg-white px-[20px] flex justify-between">
            <div className="flex  gap-2">
              <img src={item.image} className="w-20"></img>
              <div className="flex justify-center items-center flex-col">
                <h3 className="text-zinc-800 font-semibold text-lg">{item.name}</h3>
                <p className="text-red-600 text-lg font-semibold">{item.price.toFixed(2)}</p> 
              </div>
            </div>
            <div className="flex justify-center items-center flex-col gap-2">
                <button className="text-white bg-red-600 w-7 h-7 items-center justify-center flex rounded-full" onClick={()=>deleteCartItems(item)}><FaTrash/></button>
                <div className="flex gap-2">
                <button className="text-white bg-orange-500 w-7 h-7 flex items-center justify-center rounded-full" onClick={()=>handleDeletion(item)}><FaMinus/></button>
                <span>{item.quantity}</span>
                <button className="text-white bg-orange-500 w-7 h-7 flex items-center justify-center rounded-full" onClick={()=>handleAddition(item)}><FaPlus/></button>
                </div>
            </div>
          </div>
                )
            })
         }
        </div>
        <div className="px-10 border-y border-zinc-300 pt-2 mb-5">
        <div className="flex justify-between">
          <span className="text-zinc-800">SubTotal</span>
          <span className="text-zinc-800">${calculateSubTotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-zinc-800">Shipping &amp; Handling</span>
          <span className="text-zinc-800">${calculateShipping}</span>
        </div>
        <div className="flex justify-between py-2 border-t border-zinc-300">
          <span className="text-lg text-blue-600 font-bold">Order Total</span>
          <span className="text-lg text-blue-600 font-bold">${orderTotal}</span>
        </div>
      </div>
      <div className="px-10 flex gap-2 justify-between mb-5">
        <button className="bg-orange-500 px-10 py-2 text-white active:bg-orange-700" onClick={()=>setShowCart(false)}>Close</button>
        <button className="bg-orange-500 px-10 py-2 text-white  active:bg-orange-700">Checkout</button>
      </div>
      </div>
    </section>
  );
};

export default Cart;
