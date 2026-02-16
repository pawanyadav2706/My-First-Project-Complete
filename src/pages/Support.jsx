import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Support = () => {
  const [isVisible, setIsVisible] = useState({})

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(prev => ({ ...prev, [entry.target.id]: true }))
        }
      })
    }, { threshold: 0.15 })

    document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-green-50 to-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 bg-white shadow-sm">
        <Link to="/">
          <img src="/logo.svg.png" alt="Resume Pro" className="h-20 w-auto" />
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-700 hover:text-green-600 transition">Home</Link>
          <Link to="/app" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">Dashboard</Link>
        </div>
      </nav>

      {/* Header */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 text-center" data-animate id="support-header">
        <h1 className={`text-4xl md:text-5xl font-bold text-gray-800 mb-4 transition-all duration-800 transform ${isVisible['support-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>Support Center</h1>
        <p className={`text-lg text-gray-600 max-w-2xl mx-auto transition-all duration-800 delay-150 transform ${isVisible['support-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          We're here to help you succeed. Find answers to common questions and get support.
        </p>
      </section>

      {/* FAQ Section */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16" data-animate id="faq">
        <h2 className={`text-3xl font-bold text-gray-800 mb-12 text-center transition-all duration-800 ${isVisible['faq'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className={`bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition transform duration-700 ${isVisible['faq'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">How do I create a resume?</h3>
            <p className="text-gray-600">Simply sign up for an account, choose a template that matches your style, and fill in your information. Our AI will help you write compelling descriptions.</p>
          </div>

          <div className={`bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition transform duration-700 delay-100 ${isVisible['faq'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'}`}>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Can I download my resume as PDF?</h3>
            <p className="text-gray-600">Yes! You can download your resume in PDF, Word, or other formats directly from the builder. Premium users get access to advanced export options.</p>
          </div>

          <div className={`bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition transform duration-700 delay-200 ${isVisible['faq'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">How much does Resume Pro cost?</h3>
            <p className="text-gray-600">We offer a free plan with basic features. Premium plans start at just $9.99/month with unlimited downloads and advanced templates.</p>
          </div>

          <div className={`bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition transform duration-700 delay-300 ${isVisible['faq'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'}`}>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Is my data secure?</h3>
            <p className="text-gray-600">Absolutely. We use industry-standard encryption and security protocols to protect your personal information.</p>
          </div>

          <div className={`bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition transform duration-700 delay-400 ${isVisible['faq'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Can I edit my resume after creating it?</h3>
            <p className="text-gray-600">Yes! You can edit your resume anytime. Simply log in to your dashboard and make changes whenever you need to update it.</p>
          </div>

          <div className={`bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition transform duration-700 delay-500 ${isVisible['faq'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'}`}>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">How do I cancel my subscription?</h3>
            <p className="text-gray-600">You can cancel anytime from your account settings. No questions asked, no hidden fees.</p>
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 bg-green-50 rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32 my-8" data-animate id="support-contact">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Need More Help?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our support team is available 24/7 to answer any questions you have.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a href="mailto:support@resumepro.com" className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold">
              Email Support
            </a>
            <a href="tel:8809972062" className="px-8 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition font-semibold">
              Call Us
            </a>
          </div>
        </div>
      </section>

      {/* Back to Home floating button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link to="/" className="back-home-btn inline-flex items-center gap-2 px-4 py-3 bg-green-600 text-white rounded-full shadow-lg hover:scale-105 transform transition">
          ← Home
        </Link>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-600 bg-gray-50 mt-16">
        <p>&copy; 2026 Resume Pro. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Support
