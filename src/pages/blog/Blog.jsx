
import React from 'react'
import { Link } from 'react-router-dom'
import { useFetchAllProductsQuery } from
  '../../redux/features/products/productsApi'





const Blog = () => {
  const {data, isLoading, isError} = useFetchAllProductsQuery({
  category: "all",
  color: "all",
  minPrice: "",
  maxPrice: "",
  page: 1,
  limit: 8
});

const products = data?.data?.products || [];


  return (
    <div className="bg-white">

      {/* Hero Section */}
      <section className="bg-[#f8e9ee] py-20 px-5">

        <div className="max-w-7xl mx-auto text-center">

          <p className="text-[#ed3849] uppercase tracking-[4px] font-semibold text-sm mb-5">
            Lebaba Journal
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-[#181A2A] mb-6">
            Stories, Style & Inspiration
          </h1>

          <p className="max-w-2xl mx-auto text-gray-600 leading-7">
            Discover fashion inspiration, styling tips and
            the latest trends from the world of Lebaba.
          </p>

        </div>

      </section>


      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-5 pt-8">

        <p className="text-sm text-gray-500">
          <Link to="/" className="hover:text-[#ed3849]">
            Home
          </Link>
          <span className="mx-3">/</span>
          <span className="text-[#ed3849]">Blog</span>
        </p>

      </div>


      {/* Featured Blog */}
     

{isLoading && <p>Loading Products...</p>}

{isError && <p>Failed to load products!</p>}

<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

  {products.map(product => (

    <article key={product._id}
      className="border rounded-xl overflow-hidden">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold">
          {product.name}
        </h2>

        <p className="text-gray-500">
          {product.category}
        </p>

        <p className="font-bold text-[#ed3849]">
          ${product.price}
        </p>

        <Link
          to={`/shop/${product._id}`}
          className="text-[#ed3849] font-semibold"
        >
          View Product →
        </Link>

      </div>

    </article>

  ))}

</div>


      {/* Newsletter */}
      <section className="px-5 pb-20">

        <div className="max-w-7xl mx-auto bg-[#181A2A] rounded-2xl py-16 px-6 text-center">

          <p className="text-[#ed3849] font-semibold tracking-widest mb-4">
            STAY INSPIRED
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Get Fashion Inspiration
          </h2>

          <p className="text-gray-300 max-w-xl mx-auto mb-8 leading-7">
            Explore new trends, styling ideas and stories
            from the world of Lebaba.
          </p>

          <Link
            to="/shop"
            className="inline-block bg-[#ed3849] text-white px-9 py-4 rounded-lg hover:bg-white hover:text-[#181A2A] transition font-semibold"
          >
            Explore Collection
          </Link>

        </div>

      </section>

    </div>
  )
}

export default Blog
