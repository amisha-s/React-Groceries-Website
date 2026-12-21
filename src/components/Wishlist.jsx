import React from 'react'

const Wishlist = ({showWishlist ,setShowWishlist,addToWishlist}) => {
  return (
     <section>
          <div className={` z-60 full bg-gray-100 right-0 bottom-0 top-0 w-[350px] flex flex-col justify-between ${showWishlist ? 'fixed': 'hidden'}`} >
            <h1 className="text-3xl text-center mt-5">Your Wishlist</h1>
            <div className="flex-1 mt-10 gap-3 flex flex-col">
             {
                addToWishlist.map((item)=>{
                    return(
                         <div className="bg-white px-[20px] flex justify-between">
                <div className="flex  gap-2">
                  <img src={item.image} className="w-20"></img>
                  <div className="flex justify-center items-center flex-col">
                    <h3 className="text-zinc-800 font-semibold text-lg">{item.name}</h3>
                    <p className="text-red-600 text-lg font-semibold">{item.price}</p> 
                  </div>
                </div>
             
              </div>
                    )
                })
             }
            </div>
           
          <div className="px-10 flex gap-2 justify-between mb-5">
            <button className="bg-orange-500 px-10 py-2 text-white active:bg-orange-700" onClick={()=>setShowWishlist(false)}>Close</button>
            <button className="bg-orange-500 px-10 py-2 text-white  active:bg-orange-700">Clear All</button>
          </div>
          </div>
        </section>
  )
}

export default Wishlist
