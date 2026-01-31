import { useEffect } from "react";

const SEOHead = ({ title, description, keywords }) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Helper function to update or create meta tags
    const updateMetaTag = (attribute, value, content) => {
      let tag = document.querySelector(`meta[${attribute}="${value}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, value);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    // Update meta tags
    updateMetaTag("name", "description", description);
    if (keywords?.length > 0) {
      updateMetaTag("name", "keywords", keywords.join(", "));
    }

    // Update Open Graph tags
    updateMetaTag("property", "og:title", title);
    updateMetaTag("property", "og:description", description);
    updateMetaTag("property", "og:type", "website");

    // Update Twitter Card tags
    updateMetaTag("name", "twitter:card", "summary_large_image");
    updateMetaTag("name", "twitter:title", title);
    updateMetaTag("name", "twitter:description", description);

    return () => {
      // Cleanup function - reset title when component unmounts
      document.title = "PrimeGuide Partners";
    };
  }, [title, description, keywords]);

  return null; // This component doesn't render anything
};

export default SEOHead;
