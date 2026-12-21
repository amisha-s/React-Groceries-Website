import React, { useState } from "react";
import Heading from "./Heading";
import products from "../components/products"
import Cards from "./Cards";
import Button from "./Button";
import { Link } from "react-router-dom";


const Products = ({addToCart, wishlist}) => {
  const categories = ["All", "Fruits", "Vegetables", "Dairy", "SeaFood"];
  const [activeTab, setActiveTab] = useState("All");

  let filteredItems = activeTab==="All" ? products : products.filter(item=>item.category===activeTab);

  const renderCards=filteredItems.slice(0,8).map((item)=>{
    return(
        <Cards key={item.id} item={item} addToCart={addToCart}  wishlist={wishlist}/>
    )
  })

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="Our" content="Products" />
        <div className="flex flex-wrap gap-3 justify-center mt-10">
          {categories.map((item) => {
            return (
              <button
                key={item}
                onClick={()=>setActiveTab(item)}
                className={`px-4 py-2 text-lg rounded-lg w-fit hover:cursor-pointer ${
                  activeTab === item
                    ? "bg-orange-500 text-white "
                    : "bg-gray-100"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
          <div className="grid md:grid-cols-4 grid-cols-1 gap-9 mt-20">
            {renderCards}
          </div>
          <div className="mt-15 mx-auto w-fit">
            {/* <Button content="View All"></Button> */}
            <Link to="/allProducts" className="bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg text-lg hover:scale-105">View All</Link>
          </div>
      </div>
    </section>
  );
};

export default Products;
