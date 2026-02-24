import React from 'react'
import { Link } from 'react-router-dom'

const Careers = () => {
  const jobs = [
    {
      id: 1,
      title: "Senior Full-Stack Developer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      description: "Join our team to build scalable resume-building solutions."
    },
    {
      id: 2,
      title: "UI/UX Designer",
      department: "Design",
      location: "Remote",
      type: "Full-time",
      description: "Create beautiful and intuitive user experiences for millions of users."
    },
    {
      id: 3,
      title: "Product Manager",
      department: "Product",
      location: "Remote",
      type: "Full-time",
      description: "Lead product strategy and vision for Resume Pro's core platform."
    },
    {
      id: 4,
      title: "Customer Success Manager",
      department: "Success",
      location: "Remote",
      type: "Full-time",
      description: "Help our customers succeed and grow with Resume Pro."
    },
    {
      id: 5,
      title: "AI/ML Engineer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      description: "Build intelligent features powered by cutting-edge AI technology."
    },
    {
      id: 6,
      title: "Marketing Manager",
      department: "Marketing",
      location: "Remote",
      type: "Full-time",
      description: "Drive growth and brand awareness for Resume Pro globally."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-green-50 to-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 bg-white shadow-sm ">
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
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 rp-fade-in">Join Our Team</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto rp-fade-in delay-1">
          We're hiring! Be part of a team revolutionizing resume building with AI.
        </p>
      </section>

      {/* Why Join Section */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center rp-fade-in">Why Join Resume Pro?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition text-center rp-scale-in delay-1">
            <div className="text-5xl mb-4 rp-float">🌍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Remote First</h3>
            <p className="text-gray-600">Work from anywhere in the world. We believe in flexibility and trust.</p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition text-center rp-scale-in delay-2">
            <div className="text-5xl mb-4 rp-float">💰</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Competitive Salary</h3>
            <p className="text-gray-600">We offer industry-leading compensation packages and equity.</p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition text-center rp-scale-in delay-3">
            <div className="text-5xl mb-4 rp-float">📈</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Growth Opportunities</h3>
            <p className="text-gray-600">Invest in your learning with professional development budgets.</p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 bg-green-50 rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32 my-8 rp-fade-in">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center rp-slide-left">Our Benefits</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="flex gap-4 rp-scale-in delay-1">
            <div className="text-2xl flex-shrink-0 rp-float">🏥</div>
            <div>
              <h3 className="font-semibold text-gray-800">Comprehensive Health Insurance</h3>
              <p className="text-gray-600 text-sm">Medical, dental, and vision coverage for you and your family.</p>
            </div>
          </div>

          <div className="flex gap-4 rp-scale-in delay-2">
            <div className="text-2xl flex-shrink-0 rp-float">🏖️</div>
            <div>
              <h3 className="font-semibold text-gray-800">Unlimited PTO</h3>
              <p className="text-gray-600 text-sm">Take the time you need to recharge and spend with family.</p>
            </div>
          </div>

          <div className="flex gap-4 rp-scale-in delay-3">
            <div className="text-2xl flex-shrink-0 rp-float">📚</div>
            <div>
              <h3 className="font-semibold text-gray-800">Learning Budget</h3>
              <p className="text-gray-600 text-sm">$2,000/year for courses, conferences, and certifications.</p>
            </div>
          </div>

          <div className="flex gap-4 rp-scale-in delay-4">
            <div className="text-2xl flex-shrink-0 rp-float">💻</div>
            <div>
              <h3 className="font-semibold text-gray-800">Remote Setup</h3>
              <p className="text-gray-600 text-sm">$1,500 stipend for your home office equipment.</p>
            </div>
          </div>

          <div className="flex gap-4 rp-scale-in delay-1">
            <div className="text-2xl flex-shrink-0 rp-float">🎉</div>
            <div>
              <h3 className="font-semibold text-gray-800">Team Events</h3>
              <p className="text-gray-600 text-sm">Annual company retreats and monthly team celebrations.</p>
            </div>
          </div>

          <div className="flex gap-4 rp-scale-in delay-2">
            <div className="text-2xl flex-shrink-0 rp-float">📈</div>
            <div>
              <h3 className="font-semibold text-gray-800">Equity Compensation</h3>
              <p className="text-gray-600 text-sm">Own a piece of Resume Pro's success with stock options.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center rp-fade-in">Open Positions</h2>
        <div className="grid gap-6 max-w-3xl mx-auto">
          {jobs.map((job, index) => (
            <div key={job.id} className={`bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition rp-scale-in delay-${Math.min(index + 1, 5)}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{job.title}</h3>
                  <div className="flex flex-wrap gap-3">
                    <span className="text-sm text-gray-600 flex items-center gap-1">📍 {job.location}</span>
                    <span className="text-sm text-gray-600 flex items-center gap-1">💼 {job.type}</span>
                    <span className="text-sm text-gray-600 flex items-center gap-1">🏢 {job.department}</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 mb-4">{job.description}</p>
              <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold hover:scale-105 transform transition-transform">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Application Process */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 bg-green-50 rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32 my-8 rp-fade-in">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center rp-slide-right">Our Hiring Process</h2>
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Step 1 */}
          <div className="flex gap-6 items-start rp-slide-left delay-1">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-14 w-14 rounded-full bg-green-600 text-white text-xl font-bold rp-hero-pulse">1</div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-2 ">Application</h3>
              <p className="text-gray-700">Submit your resume and cover letter through our careers page.</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-6 items-start rp-slide-left delay-2">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-14 w-14 rounded-full bg-green-600 text-white text-xl font-bold">2</div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Phone Screen</h3>
              <p className="text-gray-700">Chat with our recruiting team about your background and interest in the role.</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-6 items-start rp-slide-left delay-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-14 w-14 rounded-full bg-green-600 text-white text-xl font-bold">3</div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Technical Assessment</h3>
              <p className="text-gray-700">Complete a relevant technical or practical challenge for your role.</p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex gap-6 items-start rp-slide-left delay-4">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-14 w-14 rounded-full bg-green-600 text-white text-xl font-bold">4</div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Team Interviews</h3>
              <p className="text-gray-700">Meet with team members and discuss how you can contribute to our mission.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 text-center rp-fade-in">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Ready to Make an Impact?</h2>
        <p className="text-gray-600 mb-8">Explore current openings above or check back soon for new opportunities.</p>
        <a href="mailto:careers@resumepro.com" className="inline-block px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold hover:scale-105 transform transition-transform">
          View All Positions
        </a>
      </section>
      <div className="fixed bottom-6 right-6 z-50 rp-slide-right">
              <Link to="/" className="back-home-btn inline-flex items-center gap-2 px-4 py-3 bg-green-600 text-white rounded-full shadow-lg hover:scale-105 transform transition rp-hero-pulse">
                ← Home
              </Link>
            </div>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-600 bg-gray-50 mt-16 rp-fade-in">
        <p>&copy; 2026 Resume Pro. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Careers
