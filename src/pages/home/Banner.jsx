import React from 'react'
import { Link } from 'react-router-dom'
import bannerImg from "../../assets/header.png"

const Banner = () => {
  return (
   <section className='section__container header__container'>
    <div className='header__content z-30'>
        <h4>UP TO 20% DISCOUNT ON</h4>
        <h1>Girl's Fashion</h1>
        <p>
         Discover the latest trands and express your unique style with our
         Wonem's Fashion website. Explore a curated collectioon of  clothing,
         accessories, and footwear that caters to every taste and occasion

        </p>
        <button className='btn'><Link to="/shop">EXPLORE NOW</Link></button>
    </div>

    <div className='header__image'>
        <img src={bannerImg}alt="header" />
    </div>
   </section>
  )
}

export default Banner