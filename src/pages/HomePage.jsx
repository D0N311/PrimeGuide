import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import SEOHead from "../components/SEOHead";
import PageWrapper from "../components/PageWrapper";
import AnimatedSection from "../components/AnimatedSection";
import ServiceCard from "../components/ServiceCard";
import CTASection from "../components/CTASection";

const HomePage = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true });

  const stats = [
    { number: 20, suffix: "+", label: "Female Leaders Empowered" },
    { number: 100, suffix: "+", label: "Brands Transformed" },
    { number: 5, suffix: "", label: "Years of Excellence" },
    { number: 50, suffix: "+", label: "Hotel Properties Served" },
  ];

  const testimonials = [
    {
      quote:
        "PrimeGuide Partners transformed our hotel's revenue management with their strategic approach. We saw a 35% increase in group bookings within the first quarter.",
      author: "Sarah Chen",
      title: "Director of Sales, Luxury Hotel Chain",
      rating: 5,
    },
    {
      quote:
        "Their M/WBE certification was crucial for our partnership goals, and their marketing expertise exceeded all expectations. Truly a game-changing collaboration.",
      author: "Marcus Thompson",
      title: "VP Marketing, Hospitality Group",
      rating: 5,
    },
    {
      quote:
        "From social media to revenue optimization, PrimeGuide Partners delivers results. Our brand visibility increased by 250% in just 6 months.",
      author: "Elena Rodriguez",
      title: "Brand Manager, Wellness Resort",
      rating: 5,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const Counter = ({ number, suffix, label }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (isStatsInView) {
        const duration = 2000;
        const increment = number / (duration / 50);
        const timer = setInterval(() => {
          setCount((prev) => {
            if (prev < number) {
              return Math.min(prev + increment, number);
            }
            clearInterval(timer);
            return number;
          });
        }, 50);
        return () => clearInterval(timer);
      }
    }, [number]);

    return (
      <div className="text-center">
        <div className="text-4xl lg:text-5xl font-bold text-blue-450 mb-2">
          {Math.floor(count)}
          {suffix}
        </div>
        <div className="text-slate-600 font-medium">{label}</div>
      </div>
    );
  };

  const services = [
    {
      icon: (
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      title: "Marketing & Brand Strategy",
      description:
        "Transform your brand with strategic marketing solutions that drive measurable engagement and business growth across hospitality, wellness, and retail sectors.",
      features: [
        "Creative Brand Design & Strategy Development",
        "Content Creation and Storytelling",
        "Photography and Videography",
        "SEO, UX/UI Design and Digital Advertising",
        "Email Marketing and Campaign Management",
      ],
      highlight: "Award-winning expertise",
    },
    {
      icon: (
        <svg
          className="w-12 h-12"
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
      title: "Sales & Revenue Growth",
      description:
        "Maximize your revenue potential with our proven strategies for hotels and hospitality businesses, from group sales to revenue management.",
      features: [
        "Revenue Management & Optimization",
        "Group Sales Management & Lead Generation",
        "Sales & Catering (Hotels)",
        "Public Relations & Strategic Partnerships",
        "Event Management and Operations",
      ],
      highlight: "Hotel industry specialists",
    },
    {
      icon: (
        <svg
          className="w-12 h-12"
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
      title: "Operations & Infrastructure",
      description:
        "Streamline your business operations with our comprehensive project management, HR, accounting, and web development services.",
      features: [
        "Project Management",
        "Human Resources & Recruitment",
        "Bookkeeping and Accounting",
        "Web Development on Figma, Framer, Shopify and WordPress",
      ],
      highlight: "Complete business solutions",
    },
  ];

  return (
    <PageWrapper>
      <SEOHead
        title="PrimeGuide Partners | Award-Winning Hospitality Marketing & Consulting Agency"
        description="M/WBE-certified marketing agency serving hospitality, wellness & retail brands. Award-winning strategies that drive measurable growth across the U.S."
        keywords={[
          "hospitality marketing agency",
          "hotel marketing consultants",
          "M/WBE certified agency",
          "revenue optimization hotels",
          "digital marketing hospitality",
        ]}
      />

      {/* Enhanced Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-linear-to-br from-slate-950 via-slate-900 to-blue-950 overflow-hidden">
        {/* Animated Background Elements */}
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
          <motion.div
            className="absolute bottom-20 right-20 w-48 h-48 bg-purple-500/10 rounded-full blur-xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            {/* Award Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center bg-blue-450/20 backdrop-blur-sm border border-blue-450/30 rounded-full px-6 py-3 mb-8 text-blue-300"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Named "New York's Best US Digital Marketing Agency" by DesignRush
              2021
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
            >
              <span className="text-white">Transform Your Brand into</span>
              <br />
              <span className="bg-linear-to-r from-blue-450 to-purple-500 bg-clip-text text-transparent">
                Market Leaders
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed"
            >
              PrimeGuide Partners propels brands in hospitality, wellness,
              interior design, and retail to new heights. Our M/WBE-certified
              agency delivers results-driven strategies that drive measurable
              engagement and business growth across competitive markets in the
              United States and internationally.
            </motion.p>

            {/* Key Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap justify-center items-center gap-8 mb-12 text-slate-300"
            >
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-450 rounded-full mr-3"></div>
                <span className="text-lg">M/WBE Certified NYC</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-450 rounded-full mr-3"></div>
                <span className="text-lg">20+ Female Leaders Empowered</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-450 rounded-full mr-3"></div>
                <span className="text-lg">
                  Hyatt • Hilton • Marriott Partner
                </span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-linear-to-r from-blue-450 to-purple-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center group"
              >
                Start Your Transformation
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

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white/30 text-white px-8 py-4 rounded-full text-lg font-semibold backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
                onClick={() =>
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Services
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white/60 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Animated Statistics Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-slate-850 mb-4"
            >
              Proven Results Across Industries
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 max-w-3xl mx-auto"
            >
              Our track record speaks for itself. From empowering female
              entrepreneurs to transforming major hotel chains.
            </motion.p>
          </div>

          <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <Counter
                  number={stat.number}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Enhanced Services Section */}
      <AnimatedSection id="services" className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-slate-850 mb-4"
            >
              Your Complete Marketing Partner & Hotel Consulting Experts
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 max-w-3xl mx-auto"
            >
              Our integrated team offers knowledge and expertise across
              marketing, sales growth, and operations with extensive experience
              serving major hotel chains.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <ServiceCard
                  {...service}
                  className="h-full bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 group-hover:border-blue-450/30"
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/services"
              className="inline-flex items-center bg-blue-450 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-500 transition-all duration-300 group"
            >
              View All Services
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
            </Link>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Interactive Testimonials Section */}
      <AnimatedSection className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-white mb-4"
            >
              Trusted by Industry Leaders
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-300 max-w-3xl mx-auto"
            >
              See what our clients say about the transformative impact of our
              strategies
            </motion.p>
          </div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/20"
            >
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map(
                  (_, i) => (
                    <motion.svg
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="w-6 h-6 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </motion.svg>
                  ),
                )}
              </div>

              <blockquote className="text-xl md:text-2xl text-white text-center mb-8 leading-relaxed">
                "{testimonials[currentTestimonial].quote}"
              </blockquote>

              <div className="text-center">
                <div className="text-lg font-semibold text-blue-300">
                  {testimonials[currentTestimonial].author}
                </div>
                <div className="text-slate-300">
                  {testimonials[currentTestimonial].title}
                </div>
              </div>
            </motion.div>

            {/* Testimonial Navigation */}
            <div className="flex justify-center mt-8 space-x-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? "bg-blue-450 scale-125"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Enhanced CTA Section */}
      <CTASection
        title="Ready to Elevate Your Brand?"
        description="Let's create something extraordinary together. As a proud M/WBE-certified agency, we bring diverse perspectives and innovative approaches to every challenge."
        primaryButton={{
          text: "Start Your Project",
          href: "/contact",
        }}
        secondaryButton={{
          text: "View Our Work",
          href: "/about",
        }}
        className="bg-linear-to-br from-blue-450 to-purple-500"
      />
    </PageWrapper>
  );
};

export default HomePage;
