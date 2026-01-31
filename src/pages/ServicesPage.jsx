import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import SEOHead from "../components/SEOHead";
import PageWrapper from "../components/PageWrapper";
import AnimatedSection from "../components/AnimatedSection";

const ServicesPage = () => {
  const [activeCategory, setActiveCategory] = useState("marketing");
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const serviceCategories = {
    marketing: {
      title: "Marketing & Brand Strategy",
      description: "Transform your brand with strategic marketing solutions",
      services: [
        {
          title: "Social Media Marketing",
          description:
            "Captivate your audience across every platform with our attention-commanding social strategies. PrimeGuide Partners transforms your Instagram, Threads, Facebook, Bluesky, TikTok, Pinterest, and Snapchat presence into powerful brand magnets.",
          features: [
            "Multi-platform content creation",
            "Strategic campaign management",
            "Community building and engagement",
            "Influencer partnership coordination",
            "Social media analytics and optimization",
          ],
          icon: "📱",
          highlight: "Turn casual scrollers into loyal customers",
        },
        {
          title: "Public Relations",
          description:
            "We craft powerful narratives that spotlights your brand through strategic media campaigns. Transform your business story into compelling coverage across digital, print, radio, and TV channels.",
          features: [
            "Strategic media campaign development",
            "Press release creation and distribution",
            "Media relationship management",
            "Crisis communication strategies",
            "Brand reputation management",
          ],
          icon: "📺",
          highlight: "Elite media connections unlock exclusive opportunities",
        },
        {
          title: "Email Marketing",
          description:
            "Ignite customer action with our powerfully persuasive email campaigns that transform inboxes into revenue streams. Our meticulously crafted messages blend stunning design with compelling psychology.",
          features: [
            "Advanced segmentation techniques",
            "Personalized campaign creation",
            "Automated email sequences",
            "A/B testing and optimization",
            "Comprehensive performance analytics",
          ],
          icon: "📧",
          highlight: "Experience breakthrough results with measurable ROI",
        },
        {
          title: "UX/UI Web Design & Brand Identity",
          description:
            "PrimeGuide Partners specializes in crafting high-quality SEO-friendly websites, landing pages, blogs, and e-commerce stores on platforms such as Framer, Webflow, and WordPress.",
          features: [
            "Custom logo design",
            "Curated color palette development",
            "Typography selection and guidelines",
            "Brand usage guide creation",
            "Business card and email signature design",
            "Responsive web development",
          ],
          icon: "🎨",
          highlight: "Seamless user experience across all devices",
        },
      ],
    },
    sales: {
      title: "Sales & Revenue Growth",
      description:
        "Maximize revenue potential with proven hospitality strategies",
      services: [
        {
          title: "Group Sales Management & Lead Generation (Hotels)",
          description:
            "We specialize in driving group sales and maximizing revenue through strategic lead management, seamless client communication, and targeted prospecting.",
          features: [
            "Group inquiry management",
            "Competitive contract negotiation",
            "Revenue team collaboration",
            "Availability and need date optimization",
            "Repeat business development",
          ],
          icon: "🏨",
          highlight: "Increase group bookings and streamline sales processes",
        },
        {
          title: "Revenue Optimization (Hotels Only)",
          description:
            "Transform Your Hotel's Revenue Performance: Unlock hidden profit potential with our dynamic pricing engine, strategic audits, and precision forecasting tools.",
          features: [
            "Dynamic pricing strategies",
            "Revenue performance audits",
            "Forecasting and demand analysis",
            "Competitive market analysis",
            "Yield management optimization",
          ],
          icon: "📈",
          highlight: "Custom-tailored solutions drive dramatic revenue growth",
        },
      ],
    },
    operations: {
      title: "Operations & Infrastructure",
      description:
        "Streamline business operations with comprehensive management solutions",
      services: [
        {
          title: "Human Resources",
          description:
            "Elevate your business with our comprehensive HR solutions spanning development, compliance, employee relations, performance management, payroll, compensation, and benefits administration.",
          features: [
            "Employee development programs",
            "Compliance management",
            "Performance management systems",
            "Payroll and benefits administration",
            "Hospitality-specific staffing solutions",
          ],
          icon: "👥",
          highlight: "Hospitality industry expertise for seamless operations",
        },
        {
          title: "Recruitment",
          description:
            "Drive your organization's success with our comprehensive recruitment services spanning the entire hiring lifecycle—from job requisition consulting to strategic talent pipeline development.",
          features: [
            "Job requisition consulting",
            "Candidate sourcing and screening",
            "Interview coordination",
            "Offer management and negotiation",
            "Talent pipeline development",
          ],
          icon: "🎯",
          highlight: "Expert recruitment with full employment compliance",
        },
        {
          title: "Project Management",
          description:
            "We provide streamlined project management solutions designed to drive efficiency, accountability, and growth. Our services cover task coordination, client project prioritization, and business operations support.",
          features: [
            "Task coordination and scheduling",
            "Client project prioritization",
            "Process improvement initiatives",
            "Resource allocation optimization",
            "Portfolio management and reporting",
          ],
          icon: "📋",
          highlight: "Every project aligned with business goals",
        },
        {
          title: "Accounting",
          description:
            "Essential and Essential Plus packages designed for startups to growing businesses, offering comprehensive financial support including bookkeeping, payroll, and tax assistance.",
          features: [
            "Monthly bank reconciliation",
            "Income/expense categorization",
            "Financial statements and analysis",
            "Payroll processing",
            "Tax filing support and IRS assistance",
          ],
          icon: "💰",
          highlight:
            "Stay organized and compliant with expert financial management",
        },
        {
          title: "Event Management",
          description:
            "We take pride in our elite team, skilled in launching a wide array of events. From the Hyatt Centric launch in Times Square to the NYE ball drop at Bar54, our expertise spans both small and large-scale gatherings.",
          features: [
            "Large-scale event production",
            "Influencer activation coordination",
            "Venue management and operations",
            "Grand opening and media events",
            "Virtual and in-person event experiences",
          ],
          icon: "🎉",
          highlight: "Proven expertise from Times Square to downtown San Diego",
        },
      ],
    },
  };

  return (
    <PageWrapper>
      <SEOHead
        title="Hospitality Marketing Services | PrimeGuide Partners M/WBE Agency"
        description="Comprehensive marketing, sales, and operations services for hospitality brands. Social media, revenue optimization, HR, web design, and more from an award-winning M/WBE agency."
        keywords={[
          "hospitality marketing services",
          "hotel revenue optimization",
          "social media marketing hotels",
          "hospitality web design",
          "hotel group sales management",
          "M/WBE certified marketing agency",
        ]}
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 right-20 w-40 h-40 bg-purple-500/10 rounded-full blur-xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 6,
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
              🏆 Award-Winning Services • M/WBE Certified
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight"
            >
              Comprehensive
              <br />
              <span className="bg-gradient-to-r from-blue-450 to-purple-500 bg-clip-text text-transparent">
                Hospitality Solutions
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-12"
            >
              From strategic marketing and revenue optimization to operations
              management, we deliver integrated solutions that drive measurable
              growth for hospitality, wellness, and retail brands.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap justify-center items-center gap-8 text-slate-300"
            >
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-450 rounded-full mr-3"></div>
                <span className="text-lg">11 Service Categories</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-450 rounded-full mr-3"></div>
                <span className="text-lg">Hotel Industry Specialists</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-450 rounded-full mr-3"></div>
                <span className="text-lg">Results-Driven Strategies</span>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Service Categories Navigation */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Category Selector */}
            <div className="flex justify-center mb-16">
              <div className="flex bg-slate-100 rounded-full p-2 flex-wrap">
                {Object.entries(serviceCategories).map(([key, category]) => (
                  <button
                    key={key}
                    onClick={() => setActiveCategory(key)}
                    className={`px-6 py-3 rounded-full text-lg font-semibold transition-all duration-300 capitalize whitespace-nowrap ${
                      activeCategory === key
                        ? "bg-blue-450 text-white shadow-lg"
                        : "text-slate-600 hover:text-slate-800"
                    }`}
                  >
                    {category.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Service Category Content */}
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-850 mb-4">
                  {serviceCategories[activeCategory].title}
                </h2>
                <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                  {serviceCategories[activeCategory].description}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {serviceCategories[activeCategory].services.map(
                  (service, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -10 }}
                      className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden group hover:border-blue-450/30 transition-all duration-300"
                    >
                      <div className="p-8">
                        <div className="flex items-center mb-6">
                          <div className="text-4xl mr-4">{service.icon}</div>
                          <div>
                            <h3 className="text-2xl font-bold text-slate-850 mb-2">
                              {service.title}
                            </h3>
                            {service.highlight && (
                              <div className="text-blue-450 font-semibold text-sm">
                                {service.highlight}
                              </div>
                            )}
                          </div>
                        </div>

                        <p className="text-slate-600 mb-6 leading-relaxed">
                          {service.description}
                        </p>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-slate-850 mb-3">
                            Key Features:
                          </h4>
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start">
                              <svg
                                className="w-5 h-5 text-blue-450 mt-0.5 mr-3 flex-shrink-0"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span className="text-slate-600">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-slate-50 px-8 py-4 group-hover:bg-blue-50 transition-colors duration-300">
                        <button className="text-blue-450 font-semibold hover:text-blue-600 transition-colors duration-300">
                          Learn More →
                        </button>
                      </div>
                    </motion.div>
                  ),
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-slate-850 mb-4"
            >
              Our Proven Process
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 max-w-3xl mx-auto"
            >
              From discovery to delivery, we follow a strategic approach that
              ensures exceptional results
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery & Analysis",
                description:
                  "Deep dive into your brand, audience, and market position",
              },
              {
                step: "02",
                title: "Strategy Development",
                description:
                  "Create customized strategies aligned with your business goals",
              },
              {
                step: "03",
                title: "Implementation",
                description:
                  "Execute campaigns with precision and continuous monitoring",
              },
              {
                step: "04",
                title: "Optimization",
                description:
                  "Analyze results and optimize for maximum performance",
              },
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-450 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6">
                  {process.step}
                </div>
                <h3 className="text-xl font-bold text-slate-850 mb-4">
                  {process.title}
                </h3>
                <p className="text-slate-600">{process.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-450 to-purple-500">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-12 leading-relaxed">
              Partner with PrimeGuide's award-winning team to drive measurable
              growth across all aspects of your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-450 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-100 transition-all duration-300 flex items-center group"
              >
                Get Started Today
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
                href="/about"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300"
              >
                Learn About Us
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default ServicesPage;
