import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import SEOHead from "../components/SEOHead";
import PageWrapper from "../components/PageWrapper";
import AnimatedSection from "../components/AnimatedSection";

const AboutPage = () => {
  const [activeTab, setActiveTab] = useState("story");
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const timeline = [
    {
      year: "2019",
      title: "Foundation",
      description:
        "PrimeGuide Partners founded with a mission to transform hospitality marketing",
    },
    {
      year: "2020",
      title: "M/WBE Certification",
      description:
        "Achieved M/WBE certification in New York City, expanding opportunities for diverse partnerships",
    },
    {
      year: "2021",
      title: "DesignRush Recognition",
      description:
        "Named 'New York's Best US Digital Marketing Agency' by DesignRush",
    },
    {
      year: "2022",
      title: "Hotel Partnership Expansion",
      description:
        "Established partnerships with major hotel chains including Hyatt, Hilton, and Marriott properties",
    },
    {
      year: "2023",
      title: "Female Leadership Impact",
      description:
        "Empowered over 20 female leaders and entrepreneurs through customized marketing solutions",
    },
    {
      year: "2024",
      title: "National Reach",
      description:
        "Expanded operations with partners across the United States while maintaining NYC headquarters",
    },
  ];

  const team = [
    {
      name: "Melissa Ortiz",
      role: "CEO & Founder",
      bio: "Visionary leader driving PrimeGuide Partners' mission to transform hospitality brands across the United States.",
      image: "melissa-ortiz-primeguide-partners-ceo-founder.JPG",
      linkedin: "#",
    },
    {
      name: "Brittany Edwards",
      role: "Strategic Partner",
      bio: "Expert in revenue optimization and strategic partnerships, specializing in hotel industry growth.",
      image: "Brittany Edwards.jpg",
      linkedin: "#",
    },
  ];

  const certifications = [
    {
      name: "M/WBE Certified",
      description:
        "Minority/Women-owned Business Enterprise certified in New York City",
      icon: "🏆",
    },
    {
      name: "DesignRush Accredited",
      description:
        "Accredited marketing agency recognized for excellence in digital marketing",
      icon: "⭐",
    },
    {
      name: "Squarespace Circle Member",
      description:
        "Elite partner status with leading web design and development platform",
      icon: "🔗",
    },
  ];

  const values = [
    {
      title: "Diversity & Inclusion",
      description:
        "As an M/WBE-certified agency, we bring diverse perspectives and innovative approaches to every challenge.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
          />
        </svg>
      ),
    },
    {
      title: "Results-Driven Excellence",
      description:
        "Our focus goes beyond ROI to deliver Return on Visibility—ensuring your brand gets noticed, remembered, and trusted.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
    },
    {
      title: "Industry Expertise",
      description:
        "Extensive experience serving major hotel chains alongside nonprofit organizations and global brands in hospitality, wellness, and retail.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
    },
  ];

  return (
    <PageWrapper>
      <SEOHead
        title="About PrimeGuide Partners | Award-Winning M/WBE-Certified Marketing Agency"
        description="Learn about PrimeGuide Partners, New York's award-winning M/WBE-certified marketing agency specializing in hospitality, wellness, and retail brand transformation."
        keywords={[
          "M/WBE marketing agency NYC",
          "women-owned business marketing",
          "hospitality marketing consultants",
          "DesignRush award winner",
          "minority-owned marketing agency",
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
              🏆 Award-Winning • M/WBE Certified • NYC Based
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight"
            >
              Empowering Brands Through
              <br />
              <span className="bg-gradient-to-r from-blue-450 to-purple-500 bg-clip-text text-transparent">
                Diverse Excellence
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed"
            >
              As a proud M/WBE-certified agency based in New York City, we
              transform hospitality, wellness, and retail brands through
              innovative marketing strategies that deliver measurable results.
            </motion.p>
          </AnimatedSection>
        </div>
      </section>

      {/* Interactive Content Tabs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Tab Navigation */}
            <div className="flex justify-center mb-16">
              <div className="flex bg-slate-100 rounded-full p-2">
                {["story", "timeline", "values"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 rounded-full text-lg font-semibold transition-all duration-300 capitalize ${
                      activeTab === tab
                        ? "bg-blue-450 text-white shadow-lg"
                        : "text-slate-600 hover:text-slate-800"
                    }`}
                  >
                    {tab === "story" ? "Our Story" : tab}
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
              {activeTab === "story" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-850 mb-8">
                      Award-Winning Expertise That Delivers
                    </h2>
                    <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                      <p>
                        Named "New York's Best US Digital Marketing Agency" by
                        DesignRush in 2021, our creative strategies produce
                        impactful results. We've empowered over 20 female
                        leaders and entrepreneurs through customized marketing
                        solutions that build brand equity and create new
                        opportunities.
                      </p>
                      <p>
                        With partners across the United States, we bring
                        national reach with locally-informed strategies that
                        resonate in every market we serve. Our extensive
                        experience includes serving major hotel chains including
                        Hyatt, Hilton, and Marriott properties, alongside
                        nonprofit organizations and global brands.
                      </p>
                      <p>
                        We don't just tell your story—we amplify it across every
                        touchpoint. From compelling social media and targeted
                        email campaigns to strategic digital ads and media
                        coverage, we manage your brand's narrative with
                        precision and creativity.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-blue-450 to-purple-500 rounded-2xl p-8 text-white text-center">
                      <div className="text-4xl font-bold mb-2">20+</div>
                      <div className="text-blue-100">
                        Female Leaders Empowered
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white text-center">
                      <div className="text-4xl font-bold mb-2">5+</div>
                      <div className="text-purple-100">Years of Excellence</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl p-8 text-white text-center">
                      <div className="text-4xl font-bold mb-2">100+</div>
                      <div className="text-green-100">Brands Transformed</div>
                    </div>
                    <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-8 text-white text-center">
                      <div className="text-4xl font-bold mb-2">50+</div>
                      <div className="text-orange-100">Hotel Properties</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "timeline" && (
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-850 mb-12 text-center">
                    Our Journey of Growth
                  </h2>
                  <div className="relative">
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-450"></div>
                    <div className="space-y-12">
                      {timeline.map((event, index) => (
                        <motion.div
                          key={index}
                          initial={{
                            opacity: 0,
                            x: index % 2 === 0 ? -50 : 50,
                          }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 }}
                          className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                        >
                          <div
                            className={`w-1/2 ${index % 2 === 0 ? "pr-12 text-right" : "pl-12"}`}
                          >
                            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-450">
                              <div className="text-2xl font-bold text-blue-450 mb-2">
                                {event.year}
                              </div>
                              <div className="text-xl font-semibold text-slate-850 mb-2">
                                {event.title}
                              </div>
                              <div className="text-slate-600">
                                {event.description}
                              </div>
                            </div>
                          </div>
                          <div className="w-8 h-8 bg-blue-450 rounded-full border-4 border-white shadow-lg z-10"></div>
                          <div className="w-1/2"></div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "values" && (
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-850 mb-12 text-center">
                    Our Core Values
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {values.map((value, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                        className="bg-white rounded-xl shadow-lg p-8 border border-slate-200 hover:border-blue-450/30 transition-all duration-300 text-center group"
                      >
                        <div className="text-blue-450 mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                          {value.icon}
                        </div>
                        <h3 className="text-xl font-bold text-slate-850 mb-4">
                          {value.title}
                        </h3>
                        <p className="text-slate-600 leading-relaxed">
                          {value.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-slate-850 mb-4"
            >
              Meet Our Leadership Team
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 max-w-3xl mx-auto"
            >
              Driven leaders committed to empowering brands and fostering growth
              across industries
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden group"
              >
                <div className="aspect-square bg-gradient-to-br from-blue-450 to-purple-500 flex items-center justify-center text-white text-6xl font-bold">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-850 mb-2">
                    {member.name}
                  </h3>
                  <div className="text-blue-450 font-semibold mb-4">
                    {member.role}
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {member.bio}
                  </p>
                  <a
                    href={member.linkedin}
                    className="inline-flex items-center text-blue-450 hover:text-blue-600 transition-colors duration-300"
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Connect on LinkedIn
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Awards */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-white mb-4"
            >
              Certifications & Recognition
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-300 max-w-3xl mx-auto"
            >
              Our credentials and partnerships reflect our commitment to
              excellence and diversity
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-center group cursor-pointer"
              >
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {cert.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {cert.name}
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  {cert.description}
                </p>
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
              Ready to Partner with Award-Winning Experts?
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-12 leading-relaxed">
              Join the brands that trust PrimeGuide Partners to deliver results
              that matter. Let's create something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-450 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-100 transition-all duration-300 flex items-center group"
              >
                Start Your Project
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
                href="/services"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300"
              >
                Explore Services
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default AboutPage;
