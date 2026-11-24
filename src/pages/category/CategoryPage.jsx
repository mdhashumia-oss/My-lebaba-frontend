import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ProductCarts from '../shop/ProductCards'
import  products from "../../data/products.json"


const CategoryPage = () => {
  const {categoryName} = useParams();

  const [filteredProducts, setFilteredProducts] = useState([])
  
  useEffect(()=>{
     const filtered = products.filter((product)=> product.category === categoryName.toLowerCase())
     setFilteredProducts(filtered)
   }, [])

  return (
    <>
    <section className='section__container bg-primary-light'>
      <h2 className='section__header capitalize'>{categoryName}</h2>
      <p className='section__subheader'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. 
        At, sapiente minus tempore deleniti hic vero.</p>

    </section>

    {/* Products card */}
    <div className='section__container'>
    <ProductCarts products={filteredProducts}/> 

    </div>
    </>
  )
}

export default CategoryPage