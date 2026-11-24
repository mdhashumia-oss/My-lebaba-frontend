import React from 'react'
import { Link } from 'react-router-dom'
import instalImg1 from '../assets/instagram-1.jpg'
import instalImg2 from '../assets/instagram-2.jpg'
import instalImg3 from '../assets/instagram-3.jpg'
import instalImg4 from '../assets/instagram-4.jpg'
import instalImg5 from '../assets/instagram-5.jpg'
import instalImg6 from '../assets/instagram-6.jpg'

const Footer = () => {
  return (
    <>
     <footer className="section__container footer__container">
        <div className="footer__col">
          <h4>CONTACT INFO</h4>
          <p>
            <span>
              <i className="ri-map-pin-2-fill"></i>
              </span>
              123, London Bridge
            Street, London
          </p>
          <p>
            <span>
              <i className="ri-mail-fill"></i>
              </span>
              support@Lebaba.com
          </p>
          <p>
            <span>
              <i className="ri-phone-fill"></i>
              </span>
              (+012) 3456 789
          </p>
        </div>
        <div className="footer__col">
          <h4>COMPANY</h4>
          <Link to="#">Home</Link>
          <Link to="#">About Us</Link>
          <Link to="#">Work With Us</Link>
          <Link to="#">Our Blog</Link>
          <Link to="#">Terms &amp; Conditions</Link>
        </div>
        <div className="footer__col">
          <h4>USEFUL LINK</h4>
          <Link to="#">Help</Link>
          <Link to="#">Track My Order</Link>
          <Link to="#">Men</Link>
          <Link to="#">Women</Link>
          <Link to="#">Dresses</Link>
        </div>
        <div className="footer__col">
          <h4>INSTAGRAM</h4>
          <div className="instagram__grid">
            <img src={instalImg1} alt="instagram" />

            <img src={instalImg2}  alt="instagram" /> 

              <img src={instalImg3}  alt="instagram" />

            <img src={instalImg4}  alt="instagram"/>
            <img src={instalImg5}  alt="instagram" />
            <img src={instalImg6}  alt="instagram"/>
          </div>
        </div>
      </footer>
      <div className="footer__bar">
        Copyright © 2025 Web Design Mastery. All rights reserved.
      </div>
    </>
  )
}

export default Footer