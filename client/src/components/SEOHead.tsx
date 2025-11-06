import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  townName?: string;
  ogImage?: string;
  ogType?: string;
  heroImage?: string; // New prop for hero background images
  h1Text?: string; // New prop to override title with H1 text
}

export default function SEOHead({ 
  title, 
  description, 
  keywords = "golf carts, Middlesex County, electric golf carts, golf cart sales, golf cart service", 
  canonicalUrl,
  townName,
  ogImage = "/attached_assets/Middlesex Golf Carts_1756137779516.png",
  ogType = "website",
  heroImage, // Hero image from component props/data
  h1Text // H1 text override
}: SEOHeadProps) {
  useEffect(() => {
    // Use H1 text as title if provided, otherwise use title prop
    const finalTitle = h1Text || title;
    
    // Ensure description ends with 'Call 1-844-844-6638.' if it doesn't already
    const finalDescription = description.endsWith('Call 1-844-844-6638.') 
      ? description 
      : `${description}${description.endsWith('.') ? '' : '.'} Call 1-844-844-6638.`;
    
    // Choose the best image: hero image > custom ogImage > default logo
    const finalOgImage = heroImage || ogImage;
    const fullOgImageUrl = finalOgImage.startsWith('http') 
      ? finalOgImage 
      : `https://middlesexgolfcarts.com${finalOgImage}`;
    
    // Set page title
    document.title = finalTitle;
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", finalDescription);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = finalDescription;
      document.head.appendChild(meta);
    }
    
    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute("content", keywords);
    } else {
      const meta = document.createElement("meta");
      meta.name = "keywords";
      meta.content = keywords;
      document.head.appendChild(meta);
    }
    
    // Set canonical URL
    if (canonicalUrl) {
      const canonicalLink = document.querySelector('link[rel="canonical"]');
      if (canonicalLink) {
        canonicalLink.setAttribute("href", canonicalUrl);
      } else {
        const link = document.createElement("link");
        link.rel = "canonical";
        link.href = canonicalUrl;
        document.head.appendChild(link);
      }
    }
    
    // Set favicon
    const existingFavicon = document.querySelector('link[rel="icon"]');
    if (existingFavicon) {
      existingFavicon.setAttribute("href", "https://middlesexgolfcarts.com/attached_assets/Middlesex%20Golf%20Carts_1756137779516.png");
    } else {
      const favicon = document.createElement("link");
      favicon.rel = "icon";
      favicon.type = "image/png";
      favicon.href = "https://middlesexgolfcarts.com/attached_assets/Middlesex%20Golf%20Carts_1756137779516.png";
      document.head.appendChild(favicon);
    }
    
    // Set apple touch icon
    const existingAppleIcon = document.querySelector('link[rel="apple-touch-icon"]');
    if (existingAppleIcon) {
      existingAppleIcon.setAttribute("href", "https://middlesexgolfcarts.com/attached_assets/Middlesex%20Golf%20Carts_1756137779516.png");
    } else {
      const appleIcon = document.createElement("link");
      appleIcon.rel = "apple-touch-icon";
      appleIcon.href = "https://middlesexgolfcarts.com/attached_assets/Middlesex%20Golf%20Carts_1756137779516.png";
      document.head.appendChild(appleIcon);
    }
    
    // Open Graph tags
    const updateOGTag = (property: string, content: string) => {
      const existingTag = document.querySelector(`meta[property="${property}"]`);
      if (existingTag) {
        existingTag.setAttribute("content", content);
      } else {
        const meta = document.createElement("meta");
        meta.setAttribute("property", property);
        meta.content = content;
        document.head.appendChild(meta);
      }
    };
    
    updateOGTag("og:title", finalTitle);
    updateOGTag("og:description", finalDescription);
    updateOGTag("og:type", ogType);
    updateOGTag("og:image", fullOgImageUrl);
    updateOGTag("og:image:width", "1200");
    updateOGTag("og:image:height", "630");
    updateOGTag("og:site_name", "Middlesex Golf Carts");
    updateOGTag("og:locale", "en_US");
    if (canonicalUrl) {
      updateOGTag("og:url", canonicalUrl);
    }
    
    // Twitter Card tags
    const updateTwitterTag = (name: string, content: string) => {
      const existingTag = document.querySelector(`meta[name="${name}"]`);
      if (existingTag) {
        existingTag.setAttribute("content", content);
      } else {
        const meta = document.createElement("meta");
        meta.name = name;
        meta.content = content;
        document.head.appendChild(meta);
      }
    };
    
    updateTwitterTag("twitter:card", "summary_large_image");
    updateTwitterTag("twitter:title", finalTitle);
    updateTwitterTag("twitter:description", finalDescription);
    updateTwitterTag("twitter:image", fullOgImageUrl);
    updateTwitterTag("twitter:site", "@MiddlesexGolfCarts");
    updateTwitterTag("twitter:creator", "@MiddlesexGolfCarts");
    
    // Structured Data (JSON-LD)
    if (townName) {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": `Middlesex Golf Carts - ${townName}`,
        "description": finalDescription,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": townName,
          "addressRegion": "NJ",
          "addressCountry": "US"
        },
        "telephone": "1-844-844-6638",
        "email": "info@middlesexgolfcarts.com",
        "url": canonicalUrl,
        "logo": "https://middlesexgolfcarts.com/attached_assets/Middlesex Golf Carts_1756137779516.png",
        "image": fullOgImageUrl,
        "serviceArea": {
          "@type": "GeoCircle",
          "geoMidpoint": {
            "@type": "GeoCoordinates",
            "latitude": "40.4862",
            "longitude": "-74.4518"
          },
          "geoRadius": "50000"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Golf Cart Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Electric Golf Carts",
                "brand": ["Denago", "Evolution"]
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Golf Cart Sales"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Golf Cart Maintenance"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Golf Cart Rentals"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Golf Cart Financing"
              }
            }
          ]
        },
        "openingHours": "Mo-Sa 09:00-18:00",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "127"
        },
        "priceRange": "$$"
      };
      
      const existingScript = document.querySelector('script[type="application/ld+json"]');
      if (existingScript) {
        existingScript.textContent = JSON.stringify(structuredData);
      } else {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.textContent = JSON.stringify(structuredData);
        document.head.appendChild(script);
      }
    }
  }, [title, description, keywords, canonicalUrl, townName, ogImage, ogType, heroImage, h1Text]);

  return null;
}