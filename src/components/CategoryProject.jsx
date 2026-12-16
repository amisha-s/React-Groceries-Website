import React from 'react'
import Banner from './Banner'
import products from './products'
import Cards from './Cards'

const CategoryProject = ({ title, image, categories = [] }) => {
  const filteredProducts = categories.includes('All')
    ? products
    : products.filter(item => categories.includes(item.category))

  const renderProduct = filteredProducts.map(product => (
    <Cards key={product.id} item={product} />
  ))

  return (
    <div>
      <Banner title={title} image={image} />
      <div className="grid md:grid-cols-4 gap-9 py-20 max-w-[1400px] mx-auto px-10">
        {renderProduct}
      </div>
    </div>
  )
}

export default CategoryProject
