import React from 'react'
import { Link } from 'react-router-dom'
import RatingStars from '../../componennts/RatingStars'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../redux/features/cart/cartSlice'

const ProductCards = ({products = []}) => {
  const dispatch = useDispatch()
  const handleAddToCard = (product) =>{
      dispatch(addToCart(product))
  }
  // console.log("All Products:", products);
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
      {
       products.length > 0 ? (products.map((product, index) => (
          <div key={index} className='product__card'>
            <div className='relative'>
              <Link to={`/shop/${product._id}`}><img
                src={product?.image} alt="Casual Pants for Woman"
                className='max-h-96 md:h-64 w-full object-cover hover:scale-105 transition-all duration-300'
              />
              </Link>
              <div className='hover:block absolute top-3 right-3'>
                <button onClick={() =>handleAddToCard(product)}>
                  <i className='ri-shopping-cart-2-line bg-primary p-1.5 text-white hover:bg-primarydark'></i>
                </button>
              </div>
            </div>
            <div>
              <h4>{product?.name}</h4>
              <p>{product?.price} {product?.oldPrice ? <s>{product?.oldPrice}</s> : null}</p>
              <RatingStars rating= {product?.rating}/>
            </div>
          </div>
        ))) : <div className='text-2xl font-bold text-primary'>No product found!</div>
      }
    </div>
  )
}

export default ProductCards 