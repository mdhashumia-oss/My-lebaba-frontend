
import React from 'react'
import { Link } from 'react-router-dom'

const Pages = () => {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center">
        <div className='bg-[#f8e9ee] py-10 mb-5'>
             <p className="text-[#ed3849] font-semibold">
          EXPLORE LEBABA
        </p>

        <h1 className="text-4xl font-bold mt-3 mb-5">
          Discover Our Pages
        </h1>

        <p className="text-gray-600 mb-12">
          Learn more about Lebaba and our shopping experience.
        </p>
        </div>
       

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

          {[
            { name: 'About Us', path: '/pages/aboutUs' },
            { name: 'FAQ', path: '/pages/faq' },
            { name: 'Blog', path: '/pages/blog' },
            { name: 'Privacy Policy', path: '/pages/privacyPolicy' }
          ].map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="bg-white p-8 rounded-xl shadow-sm
              hover:shadow-lg transition"
            >
              <h2 className="text-xl font-bold">
                {item.name}
              </h2>
              <p className="text-[#ed3849] mt-3">
                Explore More →
              </p>
            </Link>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Pages
