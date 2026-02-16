import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'

const Blogs = () => {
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
  const blogPosts = [
    {
      id: 1,
      title: "10 Resume Mistakes You're Probably Making",
      excerpt: "Learn about the most common resume mistakes and how to avoid them to increase your chances of getting hired.",
      date: "Feb 10, 2026",
      category: "Resume Tips"
    },
    {
      id: 2,
      title: "ATS-Friendly Resume: Complete Guide",
      excerpt: "Understand how Applicant Tracking Systems work and optimize your resume to get past the bots.",
      date: "Feb 8, 2026",
      category: "Career"
    },
    {
      id: 3,
      title: "How to Format Your Resume for Different Industries",
      excerpt: "Discover industry-specific resume formatting tips to make your application stand out.",
      date: "Feb 5, 2026",
      category: "Resume Tips"
    },
    {
      id: 4,
      title: "The Power of a Strong Summary Statement",
      excerpt: "Master the art of writing an impactful professional summary that captures recruiter attention.",
      date: "Jan 30, 2026",
      category: "Writing"
    },
    {
      id: 5,
      title: "Quantify Your Achievements on Your Resume",
      excerpt: "Learn how to use numbers and metrics to make your accomplishments more impressive and memorable.",
      date: "Jan 25, 2026",
      category: "Resume Tips"
    },
    {
      id: 6,
      title: "Interview Preparation: Start with Your Resume",
      excerpt: "Use your resume effectively to prepare for interviews and make a lasting impression.",
      date: "Jan 20, 2026",
      category: "Career"
    }
  ]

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
        <h1 data-animate className="rp-hidden text-4xl md:text-5xl font-bold text-gray-800 mb-4">Resume & Career Blog</h1>
        <p data-animate className="rp-hidden text-lg text-gray-600 max-w-2xl mx-auto">
          Tips, tricks, and insights to help you land your dream job.
        </p>
      </section>

      {/* Featured Video */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32 mb-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div data-animate className="rp-hidden">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">How to Create a Professional Resume</h2>
            <p className="text-gray-600 mb-6">Watch our expert guide on crafting a resume that gets you noticed by recruiters. Learn formatting tips, content strategies, and common mistakes to avoid.</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-green-600 text-xl">✓</span>
                <p className="text-gray-700">Master ATS-friendly formatting</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-600 text-xl">✓</span>
                <p className="text-gray-700">Highlight your best achievements</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-600 text-xl">✓</span>
                <p className="text-gray-700">Avoid costly resume mistakes</p>
              </div>
            </div>
          </div>
          <div data-animate className="rp-hidden rounded-xl overflow-hidden shadow-xl" style={{ transitionDelay: '100ms' }}>
            <div className="bg-gray-800 aspect-video flex items-center justify-center relative group">
              <iframe 
                width="100%" 
                height="100%" 
                src="Untitled video - Made with Clipchamp (8).mp4" 
                title="How to Create a Professional Resume" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <h2 data-animate className="rp-hidden text-3xl font-bold text-gray-800 mb-8 text-center">Latest Articles</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {blogPosts.map((post, idx) => (
            <article key={post.id} data-animate className="rp-hidden bg-white rounded-lg shadow-lg hover:shadow-xl transition overflow-hidden cursor-pointer hover:scale-105 transform transition-transform" style={{ transitionDelay: `${idx * 80}ms` }}>
              <div className="bg-gradient-to-r from-green-400 to-green-600 h-40"></div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">{post.category}</span>
                  <span className="text-sm text-gray-500">{post.date}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 hover:text-green-600 transition">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <a href="#" className="text-green-600 font-semibold hover:text-green-700 transition">Read More →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section data-animate className="rp-hidden px-6 md:px-16 lg:px-24 xl:px-32 py-16 bg-green-50 rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32 my-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-gray-600 mb-8">Get weekly resume tips and career advice delivered to your inbox.</p>
          <form className="flex gap-3 mb-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold">
              Subscribe
            </button>
          </form>
          <p className="text-sm text-gray-600">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </section>

      {/* Categories */}
      <section data-animate className="rp-hidden px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Browse by Category</h2>
        <div className="grid md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <a href="#" className="p-4 border-2 border-gray-200 rounded-lg text-center hover:border-green-600 hover:bg-green-50 transition transform hover:scale-110 hover:shadow-lg transition-all" style={{ transitionDelay: '0ms' }}>
            <span className="text-2xl block mb-2">📝</span>
            <p className="font-semibold text-gray-800">Resume Tips</p>
          </a>
          <a href="#" className="p-4 border-2 border-gray-200 rounded-lg text-center hover:border-green-600 hover:bg-green-50 transition transform hover:scale-110 hover:shadow-lg transition-all" style={{ transitionDelay: '40ms' }}>
            <span className="text-2xl block mb-2">💼</span>
            <p className="font-semibold text-gray-800">Career</p>
          </a>
          <a href="#" className="p-4 border-2 border-gray-200 rounded-lg text-center hover:border-green-600 hover:bg-green-50 transition transform hover:scale-110 hover:shadow-lg transition-all" style={{ transitionDelay: '80ms' }}>
            <span className="text-2xl block mb-2">✍️</span>
            <p className="font-semibold text-gray-800">Writing</p>
          </a>
          <a href="#" className="p-4 border-2 border-gray-200 rounded-lg text-center hover:border-green-600 hover:bg-green-50 transition transform hover:scale-110 hover:shadow-lg transition-all" style={{ transitionDelay: '120ms' }}>
            <span className="text-2xl block mb-2">🎯</span>
            <p className="font-semibold text-gray-800">Job Search</p>
          </a>
        </div>
      </section>
          <div className="fixed bottom-6 right-6 z-50">
                  <Link to="/" className="back-home-btn inline-flex items-center gap-2 px-4 py-3 bg-green-600 text-white rounded-full shadow-lg hover:scale-105 transform transition rp-hero-pulse">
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

export default Blogs
