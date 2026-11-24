
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const faqData = [
  {
    category: "General Questions",
    icon: "✦",
    questions: [
      {
        question: "What is Lebaba?",
        answer: "Lebaba is an online fashion shopping destination where you can explore stylish clothing, accessories and lifestyle products."
      },
      {
        question: "How can I contact Lebaba?",
        answer: "You can contact our customer support team through our Contact page for any shopping-related assistance."
      },
      {
        question: "Do I need an account to shop?",
        answer: "Creating an account helps you manage your orders, track purchases and enjoy a better shopping experience."
      }
    ]
  },
  {
    category: "Orders & Shopping",
    icon: "🛍",
    questions: [
      {
        question: "How can I place an order?",
        answer: "Choose your favorite product, select the available options, add it to your cart and proceed to checkout."
      },
      {
        question: "Can I cancel my order?",
        answer: "Please contact our support team as soon as possible. Cancellation depends on the current processing status of your order."
      },
      {
        question: "How can I track my order?",
        answer: "Visit your account dashboard and open the Orders section to check your available order status."
      }
    ]
  },
  {
    category: "Payment",
    icon: "💳",
    questions: [
      {
        question: "What payment methods are available?",
        answer: "Available payment methods will be displayed during the checkout process."
      },
      {
        question: "Is my payment information secure?",
        answer: "We use secure payment processing services to help protect your payment transactions."
      }
    ]
  },
  {
    category: "Shipping & Delivery",
    icon: "🚚",
    questions: [
      {
        question: "How long does delivery take?",
        answer: "Delivery time depends on your location and order processing. Available delivery information will be provided during checkout."
      },
      {
        question: "How much is the delivery charge?",
        answer: "Applicable shipping charges will be displayed during checkout before you confirm your order."
      }
    ]
  },
  {
    category: "Returns & Refunds",
    icon: "↩",
    questions: [
      {
        question: "Can I return a product?",
        answer: "Product returns are subject to our return policy. Please contact customer support for assistance."
      },
      {
        question: "How long does a refund take?",
        answer: "Refund processing time depends on the payment method and payment provider."
      }
    ]
  }
]

export const FAQ = () => {

  const [activeCategory, setActiveCategory] = useState("General Questions")
  const [activeQuestion, setActiveQuestion] = useState(null)
  const [search, setSearch] = useState("")

  const selectedCategory = faqData.find(
    item => item.category === activeCategory
  )

  const filteredQuestions = selectedCategory?.questions.filter(
    item => item.question.toLowerCase().includes(search.toLowerCase())
  ) || []

  return (
    <div className="bg-white">

      {/* Hero Section */}
      <section className="bg-[#f8e9ee] px-5 py-16 md:py-24">

        <div className="max-w-7xl mx-auto text-center">

          <p className="text-[#ed3849] uppercase tracking-[4px] text-sm font-semibold mb-5">
            Help & Support
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-[#181A2A] mb-6">
            Frequently Asked Questions
          </h1>

          <p className="max-w-2xl mx-auto text-gray-600 leading-7">
            Everything you need to know about shopping with
            Lebaba. Find answers to your questions below.
          </p>

          <div className="max-w-xl mx-auto mt-10 relative">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your questions..."
              className="w-full bg-white rounded-full py-5 pl-14 pr-6 outline-none shadow-md focus:ring-2 focus:ring-[#ed3849]"
            />

            <span className="absolute left-6 top-1/2 -translate-y-1/2 text-xl">
              ⌕
            </span>

          </div>

        </div>

      </section>


      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-5 pt-8">

        <p className="text-sm text-gray-500">
          <Link to="/" className="hover:text-[#ed3849]">
            Home
          </Link>
          <span className="mx-3">/</span>
          <span className="text-[#ed3849]">FAQ</span>
        </p>

      </div>


      {/* FAQ Main Section */}
      <section className="max-w-7xl mx-auto px-5 py-16">

        <div className="grid lg:grid-cols-12 gap-10">

          {/* Sidebar */}
          <div className="lg:col-span-4">

            <h2 className="text-2xl font-bold text-[#181A2A] mb-3">
              Help Center
            </h2>

            <p className="text-gray-500 mb-7 leading-7">
              Browse our help topics and find the information
              you are looking for.
            </p>

            <div className="bg-gray-50 rounded-2xl p-4 space-y-2">

              {faqData.map((item) => (

                <button
                  key={item.category}
                  onClick={() => {
                    setActiveCategory(item.category)
                    setActiveQuestion(null)
                    setSearch("")
                  }}
                  className={`w-full flex items-center justify-between p-4 rounded-xl text-left transition duration-300 ${
                    activeCategory === item.category
                      ? "bg-[#ed3849] text-white shadow-md"
                      : "bg-white text-gray-700 hover:bg-[#f8e9ee]"
                  }`}
                >

                  <span className="flex items-center gap-3">
                    <span>{item.icon}</span>
                    <span className="font-medium text-sm">
                      {item.category}
                    </span>
                  </span>

                  <span>›</span>

                </button>

              ))}

            </div>


            {/* Help Card */}
            <div className="mt-8 bg-[#f8e9ee] rounded-2xl p-7">

              <div className="text-3xl mb-4">💬</div>

              <h3 className="text-xl font-bold text-[#181A2A] mb-3">
                Need More Help?
              </h3>

              <p className="text-gray-600 text-sm leading-6 mb-6">
                Our support team is ready to help you with
                your questions.
              </p>

              <Link
                to="/contact"
                className="block text-center bg-[#ed3849] text-white py-3 rounded-lg hover:bg-[#181A2A] transition"
              >
                Contact Us
              </Link>

            </div>

          </div>


          {/* Questions */}
          <div className="lg:col-span-8">

            <div className="mb-8">

              <p className="text-[#ed3849] font-semibold uppercase tracking-widest text-sm mb-3">
                Questions & Answers
              </p>

              <h2 className="text-3xl font-bold text-[#181A2A]">
                {activeCategory}
              </h2>

              <p className="text-gray-500 mt-3">
                Find helpful answers to common questions.
              </p>

            </div>


            <div className="space-y-4">

              {filteredQuestions.length > 0 ? (

                filteredQuestions.map((item, index) => {

                  const isOpen = activeQuestion === index

                  return (

                    <div
                      key={item.question}
                      className={`border rounded-xl overflow-hidden transition duration-300 ${
                        isOpen
                          ? "border-[#ed3849] shadow-md"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >

                      <button
                        onClick={() => setActiveQuestion(
                          isOpen ? null : index
                        )}
                        className="w-full flex items-center justify-between gap-4 p-6 text-left"
                      >

                        <span className="font-semibold text-[#181A2A] text-base md:text-lg">
                          {item.question}
                        </span>

                        <span className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-xl transition ${
                          isOpen
                            ? "bg-[#ed3849] text-white"
                            : "bg-[#f8e9ee] text-[#ed3849]"
                        }`}>
                          {isOpen ? "−" : "+"}
                        </span>

                      </button>


                      {isOpen && (

                        <div className="px-6 pb-6 pt-1">

                          <div className="border-t border-gray-100 pt-5">

                            <p className="text-gray-600 leading-8">
                              {item.answer}
                            </p>

                          </div>

                        </div>

                      )}

                    </div>

                  )

                })

              ) : (

                <div className="bg-gray-50 rounded-xl p-10 text-center">

                  <div className="text-4xl mb-4">🔍</div>

                  <h3 className="font-bold text-xl mb-2">
                    No Questions Found
                  </h3>

                  <p className="text-gray-500">
                    Try searching with another keyword.
                  </p>

                </div>

              )}

            </div>

          </div>

        </div>

      </section>


      {/* Bottom CTA */}
      <section className="px-5 pb-20">

        <div className="max-w-7xl mx-auto bg-[#181A2A] rounded-2xl py-16 px-6 text-center">

          <p className="text-[#ed3849] font-semibold tracking-widest mb-4">
            WE ARE HERE FOR YOU
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Still Have Questions?
          </h2>

          <p className="text-gray-300 max-w-xl mx-auto mb-8 leading-7">
            We would love to hear from you. Get in touch
            with our team for personalized assistance.
          </p>

          <Link
            to="/contact"
            className="inline-block bg-[#ed3849] text-white px-9 py-4 rounded-lg hover:bg-white hover:text-[#181A2A] transition duration-300 font-semibold"
          >
            Get In Touch
          </Link>

        </div>

      </section>

    </div>
  )
}


