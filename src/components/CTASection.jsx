import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CTASection = ({
  title = "Ready to Transform Your Brand?",
  subtitle = "Let's discuss how PrimeGuide Partners can elevate your hospitality business with data-driven marketing and strategic consulting.",
  primaryText = "Start Your Journey",
  primaryLink = "/contact",
  secondaryText = "Learn More",
  secondaryLink = "/about",
  variant = "default",
}) => {
  const bgClass =
    variant === "dark"
      ? "bg-slate-900"
      : "bg-gradient-to-r from-blue-600 to-purple-600";

  return (
    <section className={`py-20 ${bgClass}`}>
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {title}
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={primaryLink}
              className="px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              {primaryText}
            </Link>
            <Link
              to={secondaryLink}
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-slate-900 transition-all duration-200"
            >
              {secondaryText}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
