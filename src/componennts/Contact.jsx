

import React, { useState } from 'react'
import axios from 'axios'
import { getBaseUrl } from '../utils/getBaseUrl'
import { Link } from 'react-router-dom'

const Contact = () => {

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }


    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsSubmitting(true);
        setSuccessMessage('');
        setErrorMessage('');

        try {
            const response = await axios.post(
                `${getBaseUrl()}/api/contact/send-message`,
                formData,
                {
                    withCredentials: true
                }
            );

            setSuccessMessage(response.data.message);

            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });

        } catch (error) {
            console.error("Contact Form Error:", error);

            setErrorMessage(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );

        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <div className="bg-white">

            {/* Page Header */}
            <section className="bg-[#f8e9ee] py-16 text-center">
                <h1 className="text-4xl font-bold text-gray-900">
                    Contact Us
                </h1>
                <p className="mt-3 text-gray-500">
                    <Link to="/" className="hover:text-[#ed3849]">Home</Link>
                    {' / '} Contact Us
                </p>
            </section>

            {/* Contact Intro */}
            <section className="max-w-7xl mx-auto px-5 py-16">
                <div className="text-center mb-12">
                    <span className="text-[#ed3849] font-semibold uppercase tracking-wider">
                        Get In Touch
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                        We'd Love To Hear From You
                    </h2>
                    <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                        Have a question about our products or your order?
                        Feel free to contact us. Our team is always ready
                        to help you.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Contact Information */}
                    <div className="lg:col-span-1 space-y-5">

                        <div className="bg-gray-50 p-7 rounded-xl">
                            <div className="w-12 h-12 bg-red-100 text-[#ed3849] rounded-full flex items-center justify-center text-2xl">
                                <i className="ri-map-pin-line"></i>
                            </div>
                            <h3 className="text-lg font-bold mt-5 text-gray-900">
                                Our Address
                            </h3>
                            <p className="text-gray-500 mt-2">
                                Bangladesh
                            </p>
                        </div>

                        <div className="bg-gray-50 p-7 rounded-xl">
                            <div className="w-12 h-12 bg-red-100 text-[#ed3849] rounded-full flex items-center justify-center text-2xl">
                                <i className="ri-mail-line"></i>
                            </div>
                            <h3 className="text-lg font-bold mt-5 text-gray-900">
                                Email Address
                            </h3>
                            <p className="text-gray-500 mt-2">
                                support@lebaba.com
                            </p>
                        </div>

                        <div className="bg-gray-50 p-7 rounded-xl">
                            <div className="w-12 h-12 bg-red-100 text-[#ed3849] rounded-full flex items-center justify-center text-2xl">
                                <i className="ri-phone-line"></i>
                            </div>
                            <h3 className="text-lg font-bold mt-5 text-gray-900">
                                Phone Number
                            </h3>
                            <p className="text-gray-500 mt-2">
                                Contact our support team
                            </p>
                        </div>

                        <div className="bg-gray-50 p-7 rounded-xl">
                            <div className="w-12 h-12 bg-red-100 text-[#ed3849] rounded-full flex items-center justify-center text-2xl">
                                <i className="ri-time-line"></i>
                            </div>
                            <h3 className="text-lg font-bold mt-5 text-gray-900">
                                Working Hours
                            </h3>
                            <p className="text-gray-500 mt-2">
                                Saturday - Thursday
                                <br />
                                9:00 AM - 6:00 PM
                            </p>
                        </div>

                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2 bg-white border border-gray-100 shadow-lg rounded-xl p-6 md:p-10">

                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                            Send Us A Message
                        </h2>
                        <p className="text-gray-500 mb-8">
                            Fill out the form below and we'll get back to you.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6">

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Your Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                        className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#ed3849]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                        className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#ed3849]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Enter message subject"
                                    required
                                    className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#ed3849]"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Your Message *
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="6"
                                    placeholder="Write your message here..."
                                    required
                                    className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none resize-none focus:border-[#ed3849]"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-[#ed3849] text-white px-8 py-3 rounded-lg
    font-semibold hover:bg-red-600 transition
    disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>

                        </form>
                    </div>

                </div>
            </section>

        </div>
    )
}

export default Contact

