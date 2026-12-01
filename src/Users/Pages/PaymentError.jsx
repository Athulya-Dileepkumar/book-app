import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  FaTimesCircle,
  FaRedoAlt,
  FaBookOpen,
  FaHome,
  FaExclamationTriangle,
  FaCreditCard
} from 'react-icons/fa'


function PaymentError() {

  const navigate = useNavigate()

  const handleRetryPayment = () => {
    navigate(-1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl border border-red-100 overflow-hidden">

        {/* Error Header */}
        <div className="bg-gradient-to-r from-red-500 to-rose-500 px-6 py-10 text-center text-white">

          <div className="flex justify-center mb-5">
            <div className="bg-white/20 p-5 rounded-full">
              <FaTimesCircle className="text-6xl text-white" />
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Payment Failed!
          </h1>

          <p className="text-red-50 text-sm md:text-base">
            Unfortunately, we couldn't complete your payment.
          </p>

        </div>

        {/* Main Content */}
        <div className="px-6 md:px-10 py-9 text-center">

          <div className="mb-7">

            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Oops! Something Went Wrong
            </h2>

            <p className="text-gray-500 text-sm leading-6 max-w-md mx-auto">
              Your payment could not be processed.
              Don't worry! You can try again or choose
              another payment method to complete your order.
            </p>

          </div>

          {/* Help Message */}
          <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-8 flex items-start gap-3 text-left">

            <FaCreditCard className="text-orange-500 text-xl mt-1 shrink-0" />

            <div>
              <h4 className="font-semibold text-gray-800 text-sm mb-1">
                What can you do?
              </h4>

              <p className="text-gray-500 text-xs leading-5">
                Check your payment details and internet
                connection. If any amount was deducted,
                contact our support team before making
                another payment.
              </p>
            </div>

          </div>

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <button onClick={handleRetryPayment} className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-xl transition duration-300 shadow-md">
              <FaRedoAlt />
              Try Again
            </button>

            <Link to="/books" className="flex items-center justify-center gap-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3 rounded-xl transition duration-300">
              <FaBookOpen />
              Browse Books
            </Link>

          </div>

          <div className="mt-5">
            <Link to="/" className="text-gray-400 hover:text-gray-700 text-sm inline-flex items-center gap-2">
              <FaHome />
              Return to Home
            </Link>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t border-gray-100 py-4 text-center">
          <p className="text-gray-400 text-xs">
            Need help? Please contact our support team.
          </p>
        </div>

      </div>

    </div>
  )
}

export default PaymentError