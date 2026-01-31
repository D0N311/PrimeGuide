import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import SEOHead from "../components/SEOHead";
import PageWrapper from "../components/PageWrapper";
import AnimatedSection from "../components/AnimatedSection";

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [emailSignup, setEmailSignup] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const categories = [
    { id: "all", name: "All Posts", count: 12 },
    { id: "marketing", name: "Marketing Strategy", count: 4 },
    { id: "revenue", name: "Revenue Optimization", count: 3 },
    { id: "social-media", name: "Social Media", count: 3 },
    { id: "industry-trends", name: "Industry Trends", count: 2 },
  ];

  const featuredArticle = {
    id: 1,
    title: "2024 Hospitality Marketing Trends: What Every Hotel Should Know",
    excerpt:
      "Discover the latest marketing strategies that are transforming the hospitality industry and driving unprecedented growth for forward-thinking brands.",
    content:
      "The hospitality landscape has evolved dramatically, with digital transformation accelerating at breakneck speed...",
    category: "marketing",
    readTime: "8 min read",
    publishDate: "January 28, 2026",
    author: {
      name: "Melissa Ortiz",
      title: "CEO & Founder",
      avatar: "melissa-ortiz-primeguide-partners-ceo-founder.JPG",
    },
    image: "hospitality-trends-2024.jpg",
    tags: ["Digital Marketing", "Hospitality", "Strategy", "Trends"],
    featured: true,
  };

  const articles = [
    {
      id: 2,
      title: "Maximizing Group Sales Revenue: A Data-Driven Approach",
      excerpt:
        "Learn how hotels are increasing group bookings by 35% through strategic lead management and dynamic pricing.",
      category: "revenue",
      readTime: "6 min read",
      publishDate: "January 25, 2026",
      author: {
        name: "Brittany Edwards",
        title: "Strategic Partner",
      },
      image: "group-sales-revenue.jpg",
      tags: ["Revenue Management", "Group Sales", "Hotels"],
    },
    {
      id: 3,
      title: "Social Media ROI: Measuring Success in Hospitality Marketing",
      excerpt:
        "Beyond likes and follows - discover the metrics that truly matter for hospitality brands on social platforms.",
      category: "social-media",
      readTime: "5 min read",
      publishDate: "January 22, 2026",
      author: {
        name: "Marketing Team",
        title: "PrimeGuide Partners",
      },
      image: "social-media-roi.jpg",
      tags: ["Social Media", "ROI", "Analytics"],
    },
    {
      id: 4,
      title: "M/WBE Certification: Opening Doors in Hospitality Partnerships",
      excerpt:
        "How M/WBE certification creates unique opportunities for diverse suppliers in the hospitality industry.",
      category: "industry-trends",
      readTime: "4 min read",
      publishDate: "January 19, 2026",
      author: {
        name: "Melissa Ortiz",
        title: "CEO & Founder",
      },
      image: "mwbe-certification.jpg",
      tags: ["M/WBE", "Diversity", "Partnerships"],
    },
    {
      id: 5,
      title: "Email Marketing Automation for Hotels: A Complete Guide",
      excerpt:
        "Transform your email campaigns with advanced segmentation and personalization techniques that drive bookings.",
      category: "marketing",
      readTime: "7 min read",
      publishDate: "January 16, 2026",
      author: {
        name: "Marketing Team",
        title: "PrimeGuide Partners",
      },
      image: "email-automation.jpg",
      tags: ["Email Marketing", "Automation", "Personalization"],
    },
    {
      id: 6,
      title: "Instagram Strategies That Convert Followers into Hotel Guests",
      excerpt:
        "Proven tactics for turning social media engagement into direct bookings and brand loyalty.",
      category: "social-media",
      readTime: "5 min read",
      publishDate: "January 13, 2026",
      author: {
        name: "Social Media Team",
        title: "PrimeGuide Partners",
      },
      image: "instagram-strategies.jpg",
      tags: ["Instagram", "Social Media", "Conversions"],
    },
    {
      id: 7,
      title: "Revenue Management in 2024: Dynamic Pricing Strategies",
      excerpt:
        "How AI-powered pricing optimization is revolutionizing hotel revenue management.",
      category: "revenue",
      readTime: "6 min read",
      publishDate: "January 10, 2026",
      author: {
        name: "Revenue Team",
        title: "PrimeGuide Partners",
      },
      image: "dynamic-pricing.jpg",
      tags: ["Revenue Management", "AI", "Pricing"],
    },
    {
      id: 8,
      title: "Building Brand Authority Through Content Marketing",
      excerpt:
        "Establish your hotel as an industry thought leader with strategic content that resonates with your audience.",
      category: "marketing",
      readTime: "6 min read",
      publishDate: "January 7, 2026",
      author: {
        name: "Content Team",
        title: "PrimeGuide Partners",
      },
      image: "content-marketing.jpg",
      tags: ["Content Marketing", "Brand Authority", "Strategy"],
    },
    {
      id: 9,
      title: "TikTok for Hotels: Capturing Gen Z Travelers",
      excerpt:
        "Discover how hotels are using TikTok to reach younger demographics and drive authentic engagement.",
      category: "social-media",
      readTime: "4 min read",
      publishDate: "January 4, 2026",
      author: {
        name: "Social Media Team",
        title: "PrimeGuide Partners",
      },
      image: "tiktok-hotels.jpg",
      tags: ["TikTok", "Gen Z", "Travel Marketing"],
    },
    {
      id: 10,
      title: "The Future of Hospitality: Sustainability Meets Marketing",
      excerpt:
        "How eco-conscious marketing strategies are reshaping guest expectations and brand positioning.",
      category: "industry-trends",
      readTime: "7 min read",
      publishDate: "January 1, 2026",
      author: {
        name: "Industry Analysts",
        title: "PrimeGuide Partners",
      },
      image: "sustainability-marketing.jpg",
      tags: ["Sustainability", "Future Trends", "Brand Positioning"],
    },
  ];

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "all" || article.category === activeCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleNewsletterSignup = (e) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log("Newsletter signup:", emailSignup);
    setSubscribed(true);
  };

  return (
    <PageWrapper>
      <SEOHead
        title="Hospitality Marketing Insights & Industry Blog | PrimeGuide Partners"
        description="Expert insights on hospitality marketing, revenue optimization, social media strategies, and industry trends from award-winning M/WBE agency PrimeGuide Partners."
        keywords={[
          "hospitality marketing blog",
          "hotel marketing insights",
          "revenue optimization tips",
          "social media hospitality",
          "M/WBE marketing expertise",
          "hospitality industry trends",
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
              📚 Expert Insights • Industry Leadership • M/WBE Perspectives
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight"
            >
              Industry
              <span className="bg-gradient-to-r from-blue-450 to-purple-500 bg-clip-text text-transparent">
                <br />
                Insights & Expertise
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-12"
            >
              Expert analysis, proven strategies, and cutting-edge trends
              shaping the future of hospitality marketing, revenue optimization,
              and business growth.
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="max-w-2xl mx-auto"
            >
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-6 py-4 pl-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-450 transition-all duration-300"
                />
                <svg
                  className="w-6 h-6 text-slate-300 absolute left-4 top-1/2 transform -translate-y-1/2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-850 mb-4">
                Featured Article
              </h2>
              <p className="text-xl text-slate-600">
                Latest insights from our team of experts
              </p>
            </motion.div>

            <motion.article
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-blue-450 to-purple-500 rounded-2xl overflow-hidden shadow-2xl text-white"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="h-64 lg:h-auto bg-white/10 flex items-center justify-center text-8xl">
                  📊
                </div>
                <div className="p-8 lg:p-12">
                  <div className="flex items-center mb-4">
                    <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium capitalize">
                      {featuredArticle.category}
                    </span>
                    <span className="text-blue-100 ml-4">
                      {featuredArticle.readTime}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-tight">
                    {featuredArticle.title}
                  </h3>

                  <p className="text-blue-100 mb-8 text-lg leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl font-bold mr-4">
                        {featuredArticle.author.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <div className="font-semibold">
                          {featuredArticle.author.name}
                        </div>
                        <div className="text-blue-100 text-sm">
                          {featuredArticle.author.title}
                        </div>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white text-blue-450 px-6 py-3 rounded-full font-semibold hover:bg-slate-100 transition-all duration-300"
                    >
                      Read More
                    </motion.button>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {featuredArticle.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs bg-white/10 text-white px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Category Filter & Articles */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    activeCategory === category.id
                      ? "bg-blue-450 text-white shadow-lg"
                      : "bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {category.name} ({category.count})
                </motion.button>
              ))}
            </div>

            {/* Articles Grid */}
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-200 hover:border-blue-450/30 transition-all duration-300 group cursor-pointer"
                >
                  {/* Article Image Placeholder */}
                  <div className="h-48 bg-gradient-to-br from-blue-450 to-purple-500 flex items-center justify-center text-white text-6xl">
                    {article.category === "marketing" && "📈"}
                    {article.category === "revenue" && "💰"}
                    {article.category === "social-media" && "📱"}
                    {article.category === "industry-trends" && "🔮"}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="bg-blue-50 text-blue-450 px-3 py-1 rounded-full text-sm font-medium capitalize">
                        {article.category.replace("-", " ")}
                      </span>
                      <span className="text-slate-500 text-sm">
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-850 mb-3 group-hover:text-blue-450 transition-colors duration-300">
                      {article.title}
                    </h3>

                    <p className="text-slate-600 mb-6 leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                          {article.author.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <div className="font-medium text-sm">
                            {article.author.name}
                          </div>
                          <div className="text-slate-500 text-xs">
                            {article.publishDate}
                          </div>
                        </div>
                      </div>

                      <svg
                        className="w-5 h-5 text-blue-450 group-hover:translate-x-1 transition-transform duration-300"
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
                    </div>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {article.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* No Results */}
            {filteredArticles.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-slate-850 mb-2">
                  No articles found
                </h3>
                <p className="text-slate-600">
                  Try adjusting your search or category filter
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-12 border border-white/10"
            >
              <div className="text-6xl mb-6">📧</div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Stay Ahead of Industry Trends
              </h2>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Get exclusive insights, strategies, and industry updates
                delivered to your inbox. Join 500+ hospitality professionals who
                trust our expertise.
              </p>

              {!subscribed ? (
                <form
                  onSubmit={handleNewsletterSignup}
                  className="max-w-md mx-auto"
                >
                  <div className="flex gap-4">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={emailSignup}
                      onChange={(e) => setEmailSignup(e.target.value)}
                      required
                      className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-full text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-450 transition-all duration-300"
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gradient-to-r from-blue-450 to-purple-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300"
                    >
                      Subscribe
                    </motion.button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-md mx-auto"
                >
                  <div className="text-green-400 text-6xl mb-4">✓</div>
                  <h3 className="text-2xl font-bold text-green-400 mb-2">
                    Welcome to the Community!
                  </h3>
                  <p className="text-slate-300">
                    Check your email for a confirmation and your first insider
                    insights.
                  </p>
                </motion.div>
              )}

              <div className="flex items-center justify-center space-x-8 mt-8 text-sm text-slate-400">
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Weekly insights
                </div>
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  No spam ever
                </div>
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Unsubscribe anytime
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Resources */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-slate-850 mb-4"
              >
                Explore More Resources
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-xl text-slate-600"
              >
                Discover additional ways to grow your business with PrimeGuide
                Partners
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Free Strategy Call",
                  description:
                    "Get personalized recommendations for your business",
                  icon: "📞",
                  link: "/contact",
                  action: "Schedule Now",
                },
                {
                  title: "Service Portfolio",
                  description:
                    "Explore our comprehensive marketing and consulting services",
                  icon: "🛠️",
                  link: "/services",
                  action: "View Services",
                },
                {
                  title: "Our Story",
                  description:
                    "Learn about our M/WBE-certified team and award-winning approach",
                  icon: "🏆",
                  link: "/about",
                  action: "Meet Our Team",
                },
              ].map((resource, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-slate-50 rounded-2xl p-8 text-center hover:bg-blue-50 transition-all duration-300 border border-slate-200 hover:border-blue-450/30"
                >
                  <div className="text-5xl mb-6">{resource.icon}</div>
                  <h3 className="text-xl font-bold text-slate-850 mb-4">
                    {resource.title}
                  </h3>
                  <p className="text-slate-600 mb-6">{resource.description}</p>
                  <motion.a
                    href={resource.link}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block bg-blue-450 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-500 transition-all duration-300"
                  >
                    {resource.action}
                  </motion.a>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default BlogPage;
