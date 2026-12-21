import React from 'react'
import { FaHeart } from "react-icons/fa";
import { FaPlus } from 'react-icons/fa';
import Button from "../components/Button.jsx"


const Cards = ({item,addToCart,wishlist}) => {
     console.log("Card item:", item);
  return (
    <div className='bg-zinc-100 p-5'>
      <div className='flex justify-between'>
        <button className='text-3xl text-zinc-300' onClick={()=>wishlist(item)}>
            <FaHeart/>
        </button>
        <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-3 py-3 text-xl rounded-lg'onClick={()=>addToCart(item)}><FaPlus/></button>
      </div>
      <div className='w-full h-50'>
        <img src={item.image} className='w-full h-full object-contain'/>
      </div>
      <div className='text-center mt-10'>
        <h3 className='text-2xl font-bold'>{item.name}</h3>
        <p>${item.price.toFixed(2)}</p>
        <Button onClick={()=>addToCart(item)} content="Shop Now"/>
      </div>
    </div>
  )
}

export default Cards
