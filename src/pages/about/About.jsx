
import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div className="bg-white">

      {/* Hero Section */}
      <section className="bg-[#f8e9ee] py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">

          <p className="text-[#ed3849] font-semibold mb-3">
            WELCOME TO LEBABA
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-5">
            About Our Store
          </h1>

          <p className="max-w-2xl mx-auto text-gray-600 leading-7">
            Discover your style with Lebaba. We bring you
            beautiful fashion, quality products and a shopping
            experience designed around you.
          </p>

        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
              alt="Lebaba fashion store"
              className="w-full h-[420px] object-cover rounded-xl"
            />
          </div>

          <div>
            <p className="text-[#ed3849] font-semibold mb-3">
              OUR STORY
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Fashion That Makes You Feel Special
            </h2>

            <p className="text-gray-600 leading-7 mb-4">
              Welcome to Lebaba, your destination for
              discovering stylish fashion and everyday
              essentials.
            </p>

            <p className="text-gray-600 leading-7 mb-6">
              We believe that fashion is more than just
              clothing. It is a way to express your personality,
              confidence and individuality.
            </p>

            <Link
              to="/shop"
              className="inline-block bg-[#ed3849] text-white
              px-7 py-3 rounded-md hover:bg-gray-900
              transition duration-300"
            >
              Explore Our Shop
            </Link>
          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-20 px-6">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">

          <div className="bg-white p-10 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold mb-4">
              Our Mission
            </h2>

            <p className="text-gray-600 leading-7">
              Our mission is to make stylish and quality
              fashion accessible while providing a convenient
              and enjoyable shopping experience.
            </p>
          </div>

          <div className="bg-white p-10 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold mb-4">
              Our Vision
            </h2>

            <p className="text-gray-600 leading-7">
              Our vision is to build a trusted online
              shopping destination where customers can
              discover products they love.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">
          <p className="text-[#ed3849] font-semibold mb-3">
            WHY CHOOSE US
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Why Shop With Lebaba?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

          <div className="border p-8 rounded-xl text-center hover:shadow-lg transition">
            <div className="text-4xl mb-4">✦</div>
            <h3 className="font-bold text-xl mb-3">
              Quality Products
            </h3>
            <p className="text-gray-600">
              Explore carefully selected products for
              your everyday needs.
            </p>
          </div>

          <div className="border p-8 rounded-xl text-center hover:shadow-lg transition">
            <div className="text-4xl mb-4">♡</div>
            <h3 className="font-bold text-xl mb-3">
              Customer First
            </h3>
            <p className="text-gray-600">
              Your satisfaction and shopping experience
              are important to us.
            </p>
          </div>

          <div className="border p-8 rounded-xl text-center hover:shadow-lg transition">
            <div className="text-4xl mb-4">➜</div>
            <h3 className="font-bold text-xl mb-3">
              Easy Shopping
            </h3>
            <p className="text-gray-600">
              Enjoy a simple and convenient online
              shopping experience.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#ed3849] py-16 px-6 text-center">

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
          Discover Your Style With Lebaba
        </h2>

        <p className="text-white mb-8">
          Find something special for yourself today.
        </p>

        <Link
          to="/shop"
          className="inline-block bg-white text-[#ed3849]
          px-8 py-3 rounded-md font-semibold
          hover:bg-gray-900 hover:text-white transition"
        >
          Shop Now
        </Link>

      </section>

    </div>
  )
}

export default About
