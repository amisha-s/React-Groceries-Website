import React from 'react'
import CategoryProject from './CategoryProject'
import BgFruits from "../assets/fruits-banner.jpg"

const FruitsVeggies = () => {
  return (
    <div>
       <CategoryProject title="Fruits and Veggies" image={BgFruits}  categories={['Fruits', 'Vegetables']} />
    </div>
  )
}

export default FruitsVeggies
