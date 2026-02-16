import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'

const Affiliate = () => {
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
        <h1 data-animate className="rp-hidden text-4xl md:text-5xl font-bold text-gray-800 mb-4">Affiliate Program</h1>
        <p data-animate className="rp-hidden text-lg text-gray-600 max-w-2xl mx-auto">
          Earn money by referring Resume Pro to your friends and followers.
        </p>
      </section>

      {/* Benefits */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <h2 data-animate className="rp-hidden text-3xl font-bold text-gray-800 mb-12 text-center">Why Join Our Affiliate Program?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div data-animate className="rp-hidden bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition text-center" style={{ transitionDelay: '80ms' }}>
            <div className="text-5xl mb-4">💰</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Competitive Commissions</h3>
            <p className="text-gray-600">Earn 30% recurring commission on every subscription you refer.</p>
          </div>

          <div data-animate className="rp-hidden bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition text-center" style={{ transitionDelay: '160ms' }}>
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Easy to Promote</h3>
            <p className="text-gray-600">We provide marketing materials, banners, and tracking links for your convenience.</p>
          </div>

          <div data-animate className="rp-hidden bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition text-center" style={{ transitionDelay: '240ms' }}>
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Detailed Dashboard</h3>
            <p className="text-gray-600">Track your referrals and earnings in real-time with our analytics dashboard.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 bg-green-50 rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32 my-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">How It Works</h2>
        <div className="max-w-3xl mx-auto">
          <div className="flex gap-8 mb-12">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-600 text-white font-bold text-xl">1</div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Sign Up</h3>
              <p className="text-gray-600">Join our affiliate program and get your unique referral link.</p>
            </div>
          </div>

          <div className="flex gap-8 mb-12">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-600 text-white font-bold text-xl">2</div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Promote</h3>
              <p className="text-gray-600">Share your link on your blog, social media, or email lists.</p>
            </div>
          </div>

          <div className="flex gap-8 mb-12">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-600 text-white font-bold text-xl">3</div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Earn</h3>
              <p className="text-gray-600">Earn 30% commission for every customer that signs up through your link.</p>
            </div>
          </div>

          <div className="flex gap-8">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-600 text-white font-bold text-xl">4</div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Get Paid</h3>
              <p className="text-gray-600">We pay commissions monthly via PayPal, Stripe, or bank transfer.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-4xl font-bold text-green-600 mb-2">30%</div>
            <p className="text-gray-600 font-semibold">Commission Rate</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-4xl font-bold text-green-600 mb-2">1000+</div>
            <p className="text-gray-600 font-semibold">Active Affiliates</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-4xl font-bold text-green-600 mb-2">$500k+</div>
            <p className="text-gray-600 font-semibold">Paid Out</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Ready to earn?</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Join thousands of affiliates earning money by recommending Resume Pro.
        </p>
        <a href="mailto:affiliate@resumepro.com" className="inline-block px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold">
          Join Affiliate Program
        </a>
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

export default Affiliate
