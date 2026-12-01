import React from 'react'
import { Link } from 'react-router-dom'
import {
  FaCheckCircle,
  FaBookOpen,
  FaHome,
  FaShieldAlt
} from 'react-icons/fa'



function PaymentSuccess() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl border border-green-100 overflow-hidden">

        {/* Success Header */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-10 text-center text-white">

          <div className="flex justify-center mb-5">
            <div className="bg-white/20 p-5 rounded-full">
              <FaCheckCircle className="text-6xl text-white" />
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Payment Successful!
          </h1>

          <p className="text-green-50 text-sm md:text-base">
            Your payment has been completed successfully.
          </p>

        </div>

        {/* Main Content */}
        <div className="px-6 md:px-10 py-9 text-center">

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Thank You for Your Purchase!
            </h2>

            <p className="text-gray-500 text-sm leading-6 max-w-md mx-auto">
              Your books are one step closer to you.
              We appreciate your order and hope you enjoy
              your reading journey with us.
            </p>
          </div>

          {/* Security Message */}
          <div className="flex items-center justify-center gap-2 text-gray-400 text-xs mb-8">
            <FaShieldAlt className="text-green-500" />
            Secure payment powered by Stripe
          </div>

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <Link to="/books" className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl transition duration-300 shadow-md">
              <FaBookOpen />
              Continue Shopping
            </Link>

            <Link to="/" className="flex items-center justify-center gap-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3 rounded-xl transition duration-300">
              <FaHome />
              Back to Home
            </Link>

          </div>

        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t border-gray-100 py-4 text-center">
          <p className="text-gray-400 text-xs">
            Thank you for choosing our Book Store!
          </p>
        </div>

      </div>

    </div>
  )
}

export default PaymentSuccess