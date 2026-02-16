import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../configs/api'

const Company = () => {
  const [isVisible, setIsVisible] = useState({})
  const [showContactModal, setShowContactModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: true
          }))
        }
      })
    }, { threshold: 0.1 })

    document.querySelectorAll('[data-animate]').forEach(el => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmitForm = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('')

    try {
      console.log('📤 Sending contact form:', formData)
      const response = await api.post('/api/contact', formData)
      console.log('✅ Response:', response.data)

      if (response.data.success) {
        setSubmitMessage('✅ Thank you! Your message has been received. We will contact you soon.')
        setFormData({
          name: '',
          email: '',
          mobile: '',
          subject: '',
          message: ''
        })
        setTimeout(() => {
          setShowContactModal(false)
          setSubmitMessage('')
        }, 3000)
      } else {
        setSubmitMessage('❌ ' + (response.data.message || 'Failed to send. Please try again.'))
      }
    } catch (error) {
      console.error('❌ Error:', error)
      console.error('Response data:', error.response?.data)
      console.error('Status code:', error.response?.status)
      const errorMsg = error.response?.data?.message || error.message || 'Error sending message'
      setSubmitMessage('❌ ' + errorMsg)
    } finally {
      setIsSubmitting(false)
    }
  }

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
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 text-center" data-animate id="header">
        <h1 className={`text-4xl md:text-5xl font-bold text-gray-800 mb-4 transition-all duration-1000 transform ${isVisible['header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>About Our Company</h1>
        <p className={`text-lg text-gray-600 max-w-2xl mx-auto transition-all duration-1000 delay-200 transform ${isVisible['header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          Building the future of resume creation with cutting-edge AI technology and user-centric design.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16" data-animate id="mission">
        <div className="grid md:grid-cols-2 gap-12">
          <div className={`bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition transform duration-1000 ${isVisible['mission'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-3xl text-green-600">🎯</span> Our Mission
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We're committed to revolutionizing the resume building experience by providing intelligent, intuitive tools that help job seekers create professional resumes in minutes. Our mission is to empower individuals to showcase their best selves to potential employers.
            </p>
          </div>

          <div className={`bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition transform duration-1000 delay-300 ${isVisible['mission'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-3xl text-green-600">👁️</span> Our Vision
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We envision a world where every job seeker has access to professional resume tools regardless of their background or experience level. By leveraging AI and modern design, we make career advancement more accessible to everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 bg-green-50 rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32 my-8" data-animate id="values">
        <h2 className={`text-3xl font-bold text-gray-800 mb-12 text-center transition-all duration-1000 ${isVisible['values'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>Core Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className={`text-center transition-all duration-1000 transform hover:scale-105 ${isVisible['values'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-5xl mb-4">💡</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Innovation</h3>
            <p className="text-gray-600">We constantly innovate to bring the latest AI and design technologies to our users.</p>
          </div>
          <div className={`text-center transition-all duration-1000 delay-200 transform hover:scale-105 ${isVisible['values'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">User-Centric</h3>
            <p className="text-gray-600">Your feedback and success drive every decision we make in our product development.</p>
          </div>
          <div className={`text-center transition-all duration-1000 delay-300 transform hover:scale-105 ${isVisible['values'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-5xl mb-4">✨</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Excellence</h3>
            <p className="text-gray-600">We're dedicated to delivering the highest quality resume building tools available.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16" data-animate id="team">
        <h2 className={`text-3xl font-bold text-gray-800 mb-12 text-center transition-all duration-1000 ${isVisible['team'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>Meet Our Team</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className={`bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition transform duration-1000 ${isVisible['team'] ? 'opacity-100 -translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-green-400 to-green-600">
              <img src="/pawan image.png" alt="Pawan Yadav" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Pawan Yadav</h3>
            <p className="text-green-600 font-semibold mb-3">Founder & CEO</p>
            <p className="text-gray-600">Full-stack developer with strong experience in modern web technologies including HTML, CSS, JavaScript, React.js, Node.js, and MERN stack development. Passionate about building scalable and user-friendly applications that empower users and enhance digital experiences.</p>
          </div>

          <div className={`bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition transform duration-1000 delay-300 ${isVisible['team'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-4xl text-white">👩‍💻</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Development Team</h3>
            <p className="text-green-600 font-semibold mb-3">Full-Stack Engineers</p>
            <p className="text-gray-600">A dedicated team of full-stack developers committed to creating efficient, scalable, and user-centric web solutions using modern technologies like React.js, Node.js, and the MERN stack.</p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32 my-8" data-animate id="stats">
        <div className="grid md:grid-cols-4 gap-8 text-white text-center">
          <div className={`transition-all duration-1000 transform ${isVisible['stats'] ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
            <div className="text-4xl font-bold mb-2">10K+</div>
            <p>Active Users</p>
          </div>
          <div className={`transition-all duration-1000 delay-200 transform ${isVisible['stats'] ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
            <div className="text-4xl font-bold mb-2">50K+</div>
            <p>Resumes Created</p>
          </div>
          <div className={`transition-all duration-1000 delay-300 transform ${isVisible['stats'] ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
            <div className="text-4xl font-bold mb-2">95%</div>
            <p>User Satisfaction</p>
          </div>
          <div className={`transition-all duration-1000 delay-500 transform ${isVisible['stats'] ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
            <div className="text-4xl font-bold mb-2">24/7</div>
            <p>Support Available</p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 text-center" data-animate id="contact">
        <h2 className={`text-3xl font-bold text-gray-800 mb-6 transition-all duration-1000 ${isVisible['contact'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>Get In Touch</h2>
        <p className={`text-gray-600 mb-8 max-w-xl mx-auto transition-all duration-1000 delay-200 ${isVisible['contact'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          Have questions about our company or the Resume Pro platform? We'd love to hear from you!
        </p>
        <div className={`flex flex-col md:flex-row justify-center gap-4 transition-all duration-1000 delay-300 ${isVisible['contact'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button onClick={() => setShowContactModal(true)} className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold hover:scale-105 transform">
            Contact Us
          </button>
          <Link to="/" className="px-8 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition font-semibold hover:scale-105 transform">
            Back to Home
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-600 bg-gray-50 mt-16">
        <p>&copy; 2026 Resume Pro. All rights reserved.</p>
      </footer>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all animate-slide-up">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 flex justify-between items-center rounded-t-2xl">
              <h2 className="text-2xl font-bold text-white">Contact Us</h2>
              <button 
                onClick={() => setShowContactModal(false)}
                className="text-white hover:text-gray-200 text-2xl transition"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {submitMessage && (
                <div className={`p-4 rounded-lg mb-4 ${submitMessage.includes('Thank') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {submitMessage}
                </div>
              )}

              <form onSubmit={handleSubmitForm} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Your full name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number</label>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    required
                    placeholder="Your mobile number"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="What is this about?"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    placeholder="Your message..."
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition resize-none"
                  ></textarea>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowContactModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .delay-200 {
          transition-delay: 200ms;
        }
        .delay-300 {
          transition-delay: 300ms;
        }
        .delay-500 {
          transition-delay: 500ms;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-in-out;
        }
        .animate-slide-up {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}

export default Company
