import React from 'react'
import Banner from './Banner'
import CategoryProject from './CategoryProject'
import BgSeaFood from "../assets/seafood-banner.jpg"

const SeaFood = () => {
  return (
    <div>
     <CategoryProject title="Meat & SeaFood" image={BgSeaFood} categories="SeaFood"/>
    </div>
  )
}

export default SeaFood
