import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'

const Pricing = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-animate]');
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('rp-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 text-center">
        <h1 data-animate className="rp-hidden text-4xl md:text-5xl font-bold text-gray-800 mb-4">Simple, Transparent Pricing</h1>
        <p data-animate className="rp-hidden text-lg text-gray-600 max-w-2xl mx-auto">
          Choose the perfect plan for your resume needs. No hidden fees.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Free Plan */}
          <div data-animate className="rp-hidden bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition" style={{ transitionDelay: '80ms' }}>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Free</h3>
            <p className="text-gray-600 mb-6">Perfect for getting started</p>
            <div className="text-4xl font-bold text-green-600 mb-6">
              $0<span className="text-lg text-gray-600">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> 1 Resume
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> Basic Templates
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> PDF Download
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <span className="text-gray-400">✗</span> AI Assistance
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <span className="text-gray-400">✗</span> Premium Templates
              </li>
            </ul>
            <button className="w-full px-4 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition font-semibold">
              Get Started
            </button>
          </div>

          {/* Pro Plan */}
          <div data-animate className="rp-hidden bg-white p-8 rounded-lg shadow-xl border-2 border-green-600 relative" style={{ transitionDelay: '180ms' }}>
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Pro</h3>
            <p className="text-gray-600 mb-6">For serious job seekers</p>
            <div className="text-4xl font-bold text-green-600 mb-6">
              $9.99<span className="text-lg text-gray-600">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> Unlimited Resumes
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> All Templates
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> Multiple Downloads
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> AI Assistance
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> Priority Support
              </li>
            </ul>
            <button className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold">
              Get Pro
            </button>
          </div>

          {/* Business Plan */}
          <div data-animate className="rp-hidden bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition" style={{ transitionDelay: '280ms' }}>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Business</h3>
            <p className="text-gray-600 mb-6">For teams and organizations</p>
            <div className="text-4xl font-bold text-green-600 mb-6">
              $49<span className="text-lg text-gray-600">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> Team Accounts
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> Custom Branding
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> Analytics Dashboard
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> API Access
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <span className="text-green-600">✓</span> 24/7 Support
              </li>
            </ul>
            <button className="w-full px-4 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition font-semibold">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 bg-green-50 rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32 my-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Billing Questions</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          <details className="bg-white p-6 rounded-lg cursor-pointer hover:shadow-lg transition">
            <summary className="font-semibold text-gray-800">Can I upgrade or downgrade anytime?</summary>
            <p className="text-gray-600 mt-3">Yes! Upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
          </details>

          <details className="bg-white p-6 rounded-lg cursor-pointer hover:shadow-lg transition">
            <summary className="font-semibold text-gray-800">Is there a free trial?</summary>
            <p className="text-gray-600 mt-3">Our Free plan is forever free! Upgrade to Pro to try premium features risk-free for 7 days.</p>
          </details>

          <details className="bg-white p-6 rounded-lg cursor-pointer hover:shadow-lg transition">
            <summary className="font-semibold text-gray-800">What payment methods do you accept?</summary>
            <p className="text-gray-600 mt-3">We accept all major credit cards, PayPal, and other digital payment methods.</p>
          </details>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Ready to get started?</h2>
        <Link to="/app" className="inline-block px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold">
          Create Your Resume Now
        </Link>
      </section>

      {/* Footer */}
      {/* Floating Back to Home button */}
      <div className="fixed bottom-6 right-6 z-50">
              <Link to="/" className="back-home-btn inline-flex items-center gap-2 px-4 py-3 bg-green-600 text-white rounded-full shadow-lg hover:scale-105 transform transition">
                ← Home
              </Link>
            </div>
      <footer className="py-8 text-center text-gray-600 bg-gray-50 mt-16">
        <p>&copy; 2026 Resume Pro. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Pricing
