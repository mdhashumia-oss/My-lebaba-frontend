import React, { useState } from 'react'
import products from "../../data/products.json"

import ProductsCards from "../shop/ProductCards.jsx"

const TrendingProducts = () => {
    const [visibleProducts, serVisibleProducts] = useState(4);
    const loadMoreProducts =() =>{
        serVisibleProducts(preCount => preCount + 4)
    }
    
  return (
    <section className='section__container product__container'>
        <h2 className='section__header'>Trending Products</h2>
        <p className='section__subheader'>Discover the Hottest Picks: Elevate Your Style with Our 
            Curated Collection of Trending Women's Fashion Products.</p>


            {/* product card */}
            <div className='mt-4'>
                <ProductsCards products={products.slice(0, visibleProducts)}/>
            </div>

            {/* load more btn */}
            <div className='product__btn'>
                {
                    visibleProducts < products.length  &&
                     <button
                     onClick={loadMoreProducts}
                      className='btn'>
                        Load More
                    </button>
                }
            </div>

    </section>
  )
}

export default TrendingProducts