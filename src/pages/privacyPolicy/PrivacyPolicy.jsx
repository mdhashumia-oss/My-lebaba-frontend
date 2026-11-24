
import React from 'react'
import { Link } from 'react-router-dom'

const PrivacyPolicy = () => {
    return (
        <div className="bg-white">
            {/* Page Header */}
            <section className="bg-[#f8e9ee] py-16 text-center">
                <h1 className="text-4xl font-bold text-gray-900">
                    Privacy Policy
                </h1>
                <p className="mt-3 text-gray-500">
                    Home / Pages / Privacy Policy
                </p>
            </section>

            {/* Privacy Content */}
            <section className="max-w-5xl mx-auto px-5 py-16">
                <div className="mb-10">
                    <p className="text-sm text-gray-500">
                        Last Updated: November 24, 2026
                    </p>
                    <h2 className="text-2xl font-bold mt-4 mb-3">
                        Welcome to Lebaba
                    </h2>
                    <p className="text-gray-600 leading-7">
                        At Lebaba, your privacy is important to us. This
                        Privacy Policy explains how we collect, use, protect,
                        and manage your personal information when you visit
                        our website or purchase our products.
                    </p>
                </div>

                <div className="space-y-9 text-gray-600 leading-7">

                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">
                            1. Information We Collect
                        </h2>
                        <p>
                            When you use our website, we may collect the
                            following information:
                        </p>
                        <ul className="list-disc pl-6 mt-3 space-y-2">
                            <li>Your name and email address.</li>
                            <li>Shipping and billing address.</li>
                            <li>Phone number and contact information.</li>
                            <li>Order history and purchase details.</li>
                            <li>Account login information.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">
                            2. How We Use Your Information
                        </h2>
                        <p>
                            We use your information to provide a better
                            shopping experience, including:
                        </p>
                        <ul className="list-disc pl-6 mt-3 space-y-2">
                            <li>Processing and delivering your orders.</li>
                            <li>Managing your account.</li>
                            <li>Providing customer support.</li>
                            <li>Sending order updates and notifications.</li>
                            <li>Improving our website and services.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">
                            3. Payment Security
                        </h2>
                        <p>
                            We use trusted third-party payment providers to
                            process transactions. We do not intentionally
                            store your complete payment card details on our
                            servers. Payment information is handled according
                            to the payment provider's security practices.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">
                            4. Cookies
                        </h2>
                        <p>
                            Our website may use cookies and similar
                            technologies to remember your preferences,
                            improve website performance, and understand
                            how visitors use our services.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">
                            5. Sharing Your Information
                        </h2>
                        <p>
                            We do not sell your personal information.
                            We may share necessary information with trusted
                            service providers, such as payment processors
                            and delivery partners, only to provide our
                            services and fulfill your orders.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">
                            6. Data Protection
                        </h2>
                        <p>
                            We take reasonable security measures to protect
                            your personal information against unauthorized
                            access, alteration, disclosure, or destruction.
                            However, no internet transmission or storage
                            system can be guaranteed to be completely secure.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">
                            7. Your Privacy Rights
                        </h2>
                        <p>
                            You may contact us to request access to,
                            correction of, or deletion of your personal
                            information, subject to applicable laws and
                            legitimate business requirements.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">
                            8. Changes to This Policy
                        </h2>
                        <p>
                            We may update this Privacy Policy from time
                            to time. Any changes will be published on
                            this page with an updated revision date.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">
                            9. Contact Us
                        </h2>
                        <p>
                            If you have any questions about this Privacy
                            Policy, please contact our support team.
                        </p>
                        <p className="mt-3">
                            Email: support@lebaba.com
                        </p>
                        <p>Website: Lebaba E-commerce</p>
                    </div>

                </div>

                {/* Bottom Button */}
                <div className="mt-12 border-t pt-8">
                    <Link
                        to="/"
                        className="inline-block bg-[#ed3849] text-white px-7 py-3 rounded-md hover:bg-red-600 transition"
                    >
                        Back to Home
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default PrivacyPolicy
