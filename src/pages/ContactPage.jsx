import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import SEOHead from "../components/SEOHead";
import PageWrapper from "../components/PageWrapper";
import AnimatedSection from "../components/AnimatedSection";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
    timeline: "",
    source: "",
  });

  const [activeTab, setActiveTab] = useState("contact");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  const contactInfo = [
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      label: "Email",
      value: "hello@primeguidepartners.com",
      href: "mailto:hello@primeguidepartners.com",
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21L6.9 11.147a1.001 1.001 0 00-.585 1.107 11.03 11.03 0 004.431 4.431 1 1 0 001.107-.585l1.76-3.324a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
      label: "Phone",
      value: "+1 (212) 457-1083",
      href: "tel:+12124571083",
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      label: "Location",
      value: "New York City, NY",
      href: null,
    },
  ];

  const socialMedia = [
    {
      name: "Instagram",
      url: "https://instagram.com/primeguidepartners",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      url: "https://facebook.com/primeguidepartners",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/company/primeguidepartners",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      name: "Twitter",
      url: "https://twitter.com/primeguidepartners",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      ),
    },
    {
      name: "Pinterest",
      url: "https://pinterest.com/primeguidepartners",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z.017.017" />
        </svg>
      ),
    },
  ];

  const services = [
    "Social Media Marketing",
    "Revenue Optimization",
    "Group Sales Management",
    "Public Relations",
    "Email Marketing",
    "Web Design & Development",
    "Human Resources",
    "Event Management",
    "Project Management",
    "Accounting Services",
    "Brand Strategy",
    "Other",
  ];

  return (
    <PageWrapper>
      <SEOHead
        title="Contact PrimeGuide Partners | M/WBE Marketing Agency NYC"
        description="Get in touch with PrimeGuide Partners for award-winning hospitality marketing, revenue optimization, and business consulting. M/WBE certified agency based in NYC."
        keywords={[
          "contact hospitality marketing agency NYC",
          "M/WBE marketing consultation",
          "hotel marketing consultation",
          "PrimeGuide Partners contact",
          "hospitality consulting services",
        ]}
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-20 w-32 h-32 bg-blue-450/10 rounded-full blur-xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <AnimatedSection className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center bg-blue-450/20 backdrop-blur-sm border border-blue-450/30 rounded-full px-6 py-3 mb-8 text-blue-300"
            >
              📞 +1 (212) 457-1083 • hello@primeguidepartners.com
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight"
            >
              Let's{" "}
              <span className="bg-gradient-to-r from-blue-450 to-purple-500 bg-clip-text text-transparent">
                Transform
              </span>
              <br />
              Your Business Together
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-12"
            >
              Ready to drive measurable growth for your hospitality, wellness,
              or retail brand? Contact our award-winning M/WBE-certified team to
              discuss your strategic goals.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap justify-center items-center gap-8 text-slate-300"
            >
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-450 rounded-full mr-3"></div>
                <span className="text-lg">M/WBE Certified</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-450 rounded-full mr-3"></div>
                <span className="text-lg">Award-Winning Agency</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-450 rounded-full mr-3"></div>
                <span className="text-lg">NYC Based • National Reach</span>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Tabs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Tab Navigation */}
            <div className="flex justify-center mb-16">
              <div className="flex bg-slate-100 rounded-full p-2">
                {[
                  { key: "contact", label: "Get in Touch" },
                  { key: "schedule", label: "Book Meeting" },
                  { key: "info", label: "Contact Info" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-6 py-3 rounded-full text-lg font-semibold transition-all duration-300 whitespace-nowrap ${
                      activeTab === tab.key
                        ? "bg-blue-450 text-white shadow-lg"
                        : "text-slate-600 hover:text-slate-800"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {activeTab === "contact" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                  {/* Contact Form */}
                  <div>
                    <h2 className="text-3xl font-bold text-slate-850 mb-8">
                      Start Your Project
                    </h2>

                    {!submitted ? (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-slate-700 font-medium mb-2">
                              Name *
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-450 focus:border-transparent transition-all duration-300 text-black placeholder:text-slate-400"
                              placeholder="Your full name"
                            />
                          </div>

                          <div>
                            <label className="block text-slate-700 font-medium mb-2">
                              Email *
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-450 focus:border-transparent transition-all duration-300 text-black placeholder:text-slate-400"
                              placeholder="your@email.com"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-slate-700 font-medium mb-2">
                              Company
                            </label>
                            <input
                              type="text"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-450 focus:border-transparent transition-all duration-300 text-black placeholder:text-slate-400"
                              placeholder="Your company name"
                            />
                          </div>

                          <div>
                            <label className="block text-slate-700 font-medium mb-2">
                              Phone
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-450 focus:border-transparent transition-all duration-300 text-black placeholder:text-slate-400"
                              placeholder="+1 (555) 123-4567"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-slate-700 font-medium mb-2">
                              Service Needed
                            </label>
                            <select
                              name="service"
                              value={formData.service}
                              onChange={handleChange}
                              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-450 focus:border-transparent transition-all duration-300 text-black placeholder:text-slate-400"
                            >
                              <option value="">Select a service</option>
                              {services.map((service) => (
                                <option key={service} value={service}>
                                  {service}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-slate-700 font-medium mb-2">
                              Project Timeline
                            </label>
                            <select
                              name="timeline"
                              value={formData.timeline}
                              onChange={handleChange}
                              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-450 focus:border-transparent transition-all duration-300 text-black placeholder:text-slate-400"
                            >
                              <option value="">Select timeline</option>
                              <option value="ASAP">ASAP</option>
                              <option value="1-3 months">1-3 months</option>
                              <option value="3-6 months">3-6 months</option>
                              <option value="6+ months">6+ months</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-slate-700 font-medium mb-2">
                            Project Budget
                          </label>
                          <select
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-450 focus:border-transparent transition-all duration-300 text-black placeholder:text-slate-400"
                          >
                            <option value="">Select budget range</option>
                            <option value="Under $5K">Under $5K</option>
                            <option value="$5K - $15K">$5K - $15K</option>
                            <option value="$15K - $30K">$15K - $30K</option>
                            <option value="$30K - $50K">$30K - $50K</option>
                            <option value="$50K+">$50K+</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-slate-700 font-medium mb-2">
                            Project Details *
                          </label>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={6}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-450 focus:border-transparent transition-all duration-300 text-black placeholder:text-slate-400"
                            placeholder="Tell us about your project, goals, and challenges..."
                          />
                        </div>

                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full bg-gradient-to-r from-blue-450 to-purple-500 text-white font-semibold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          Send Message
                        </motion.button>
                      </form>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-green-50 border border-green-200 rounded-lg p-8 text-center"
                      >
                        <div className="text-green-500 text-6xl mb-4">✓</div>
                        <h3 className="text-2xl font-bold text-green-800 mb-2">
                          Message Sent!
                        </h3>
                        <p className="text-green-700">
                          We'll get back to you within 24 hours.
                        </p>
                      </motion.div>
                    )}
                  </div>

                  {/* Why Choose Us */}
                  <div>
                    <h3 className="text-2xl font-bold text-slate-850 mb-8">
                      Why Choose PrimeGuide Partners?
                    </h3>

                    <div className="space-y-6">
                      {[
                        {
                          icon: "🏆",
                          title: "Award-Winning Expertise",
                          description:
                            "Named 'New York's Best US Digital Marketing Agency' by DesignRush in 2021",
                        },
                        {
                          icon: "🏢",
                          title: "M/WBE Certified",
                          description:
                            "Minority/Women-owned Business Enterprise certified in New York City",
                        },
                        {
                          icon: "🎯",
                          title: "Industry Specialists",
                          description:
                            "Extensive experience with Hyatt, Hilton, Marriott, and hospitality brands",
                        },
                        {
                          icon: "📈",
                          title: "Proven Results",
                          description:
                            "20+ female leaders empowered, 100+ brands transformed",
                        },
                        {
                          icon: "🌟",
                          title: "Full-Service Solutions",
                          description:
                            "Marketing, revenue optimization, HR, web design, and operations",
                        },
                      ].map((benefit, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start space-x-4"
                        >
                          <div className="text-3xl">{benefit.icon}</div>
                          <div>
                            <h4 className="text-lg font-semibold text-slate-850 mb-1">
                              {benefit.title}
                            </h4>
                            <p className="text-slate-600">
                              {benefit.description}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "schedule" && (
                <div className="text-center max-w-4xl mx-auto">
                  <h2 className="text-3xl font-bold text-slate-850 mb-8">
                    Block Our Calendars
                  </h2>
                  <p className="text-xl text-slate-600 mb-12">
                    Schedule a strategic consultation with our team
                  </p>

                  <div className="bg-gradient-to-r from-blue-450 to-purple-500 rounded-2xl p-12 text-white">
                    <div className="text-6xl mb-6">📅</div>
                    <h3 className="text-2xl font-bold mb-4">
                      Ready to Transform Your Business?
                    </h3>
                    <p className="text-xl text-blue-100 mb-8">
                      Schedule a complimentary 30-minute strategy session to
                      discuss your goals and how we can help achieve them.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                      {[
                        "Discuss your current challenges",
                        "Identify growth opportunities",
                        "Create a strategic roadmap",
                      ].map((item, index) => (
                        <div key={index} className="flex items-center">
                          <svg
                            className="w-6 h-6 text-blue-200 mr-3"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white text-blue-450 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-100 transition-all duration-300 mt-8"
                    >
                      Schedule Your Call
                    </motion.button>
                  </div>
                </div>
              )}

              {activeTab === "info" && (
                <div>
                  <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-850 mb-4">
                      Get in Touch
                    </h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                      Multiple ways to connect with our award-winning team
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {contactInfo.map((info, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center group hover:border-blue-450/30 transition-all duration-300"
                      >
                        <div className="text-blue-450 mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                          {info.icon}
                        </div>
                        <h3 className="text-xl font-bold text-slate-850 mb-4">
                          {info.label}
                        </h3>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-lg text-slate-600 hover:text-blue-450 transition-colors duration-300"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-lg text-slate-600">{info.value}</p>
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {/* Social Media */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-slate-850 mb-8">
                      Follow Us
                    </h3>
                    <div className="flex justify-center space-x-6">
                      {socialMedia.map((social, index) => (
                        <motion.a
                          key={index}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-blue-450 hover:text-white transition-all duration-300"
                        >
                          {social.icon}
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
              Ready to Create Something Extraordinary?
            </h2>
            <p className="text-xl md:text-2xl text-slate-300 mb-12 leading-relaxed">
              Join the brands that trust PrimeGuide Partners to deliver results
              that matter. Our M/WBE-certified team is ready to transform your
              business.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.a
                href="mailto:hello@primeguidepartners.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-450 to-purple-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 flex items-center group"
              >
                Email Us Now
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </motion.a>

              <motion.a
                href="tel:+12124571083"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300 flex items-center"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21L6.9 11.147a1.001 1.001 0 00-.585 1.107 11.03 11.03 0 004.431 4.431 1 1 0 001.107-.585l1.76-3.324a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                Call Now
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default ContactPage;
