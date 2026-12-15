import image1 from "../assets/image (1).jpg";
import image2 from "../assets/image (2).jpg";
import image3 from "../assets/image (3).jpg";
import image4 from "../assets/image (4).jpg";
import image5 from "../assets/image (5).jpg";

export const serviceCategories = {
  marketing: {
    label: "Digital Marketing",
    services: [
      {
        slug: "digital-marketing",
        name: "Digital Marketing",
        image: image1,
        icon: "megaphone",
        description:
          "Gain more customers online with our comprehensive digital marketing solutions including SEO, performance marketing, website development, social media marketing and content marketing. We create and employ intelligent AI-powered strategies that are tailored to our clients' needs and budgets.",
        cta: "Accelerate Business Growth",
      },
      {
        slug: "search-engine-optimization",
        name: "Search Engine Optimization (SEO)",
        image: image4,
        icon: "search",
        description:
          "Fine tune your site for optimal performance and better rankings with the help of our expert SEO team at Reachmest. Get started today to gain more customers organically.",
        cta: "Boost Your Visibility",
        subServices: [
          {
            slug: "local-seo",
            name: "Local SEO",
            icon: "mapPin",
            tagline: "Dominate local search & Google Maps",
            description:
              "Capture high-intent customers in your city or service area by optimizing your Google Business Profile, local citations, and location-specific landing pages.",
            cta: "Grow Local Visibility",
            idealFor: "Multi-location businesses, clinics, retail stores, and regional service providers.",
            deliverables: [
              "Google Business Profile optimization & posting",
              "Local citation building & NAP consistency",
              "Geo-targeted landing pages & local schema",
              "Review generation & local pack tracking",
            ],
            focusAreas: [
              { label: "Map Pack Rankings", detail: "Top-3 visibility for 'near me' & city searches" },
              { label: "Local Signals", detail: "Consistent citations & structured local schema" },
              { label: "Footfall & Calls", detail: "Direct calls, direction requests, and leads" },
            ],
          },
          {
            slug: "national-seo",
            name: "National SEO",
            icon: "flag",
            tagline: "Rank across competitive nationwide keywords",
            description:
              "Scale organic traffic across the entire country with high-authority content hubs, competitive keyword targeting, and conversion-focused landing pages.",
            cta: "Scale Nationwide",
            idealFor: "SaaS companies, B2B brands, and national service or product companies.",
            deliverables: [
              "National keyword & competitor gap analysis",
              "Pillar pages & topic cluster architecture",
              "High-converting commercial landing pages",
              "Digital PR & authoritative editorial backlinks",
            ],
            focusAreas: [
              { label: "Non-Branded Reach", detail: "Capture high-volume commercial & informational queries" },
              { label: "Topical Authority", detail: "Structured content clusters that outrank incumbents" },
              { label: "Pipeline Growth", detail: "Organic traffic aligned with qualified demos & sales" },
            ],
          },
          {
            slug: "international-seo",
            name: "International SEO",
            icon: "globe",
            tagline: "Expand seamlessly into global markets",
            description:
              "Reach audiences across countries and languages with proper hreflang implementation, regional domain architecture, and culturally localized search strategies.",
            cta: "Go Global with SEO",
            idealFor: "Global SaaS, cross-border brands, and multi-region enterprises.",
            deliverables: [
              "ccTLD, subdomain, or subfolder architecture planning",
              "Hreflang tag implementation & validation",
              "Native-language keyword research & localization",
              "Region-specific search engine & SERP optimization",
            ],
            focusAreas: [
              { label: "Multi-Region Indexing", detail: "Clean hreflang & canonical signals per locale" },
              { label: "Localized Intent", detail: "Search copy tailored to regional phrasing & culture" },
              { label: "Cross-Border Growth", detail: "Scalable organic acquisition in new markets" },
            ],
          },
          {
            slug: "ecommerce-seo",
            name: "Ecommerce SEO",
            icon: "shoppingBag",
            tagline: "Turn organic searchers into paying shoppers",
            description:
              "Drive high-intent product and category traffic with optimized collection pages, product schema, faceted navigation control, and conversion-ready copy.",
            cta: "Boost Store Revenue",
            idealFor: "D2C brands, Shopify/WooCommerce stores, and large online catalogs.",
            deliverables: [
              "Category & product page keyword optimization",
              "Product, review, and pricing rich-snippet schema",
              "Faceted navigation & canonical crawl control",
              "Buyer-guide content & internal linking strategy",
            ],
            focusAreas: [
              { label: "High-Intent Traffic", detail: "Rank category & product pages for ready-to-buy queries" },
              { label: "Rich SERP Snippets", detail: "Price, stock, and star ratings directly in results" },
              { label: "Clean Crawl Budget", detail: "Prevent duplicate URLs from filters & variants" },
            ],
          },
          {
            slug: "technical-seo",
            name: "Technical SEO",
            icon: "wrench",
            tagline: "Build a fast, crawlable search foundation",
            description:
              "Eliminate crawl bottlenecks, improve Core Web Vitals, and structure your site architecture so search engines can index and rank your pages effortlessly.",
            cta: "Fix Technical Foundations",
            idealFor: "Large websites, JS-heavy web apps, sites undergoing migrations, or stalled rankings.",
            deliverables: [
              "Full crawl, indexation & log-file audit",
              "Core Web Vitals & page speed optimization",
              "XML sitemaps, robots.txt & canonical cleanup",
              "Structured data (JSON-LD) & migration support",
            ],
            focusAreas: [
              { label: "Crawl Efficiency", detail: "Ensure key pages are discovered and indexed fast" },
              { label: "Core Web Vitals", detail: "Improve LCP, INP, and CLS across devices" },
              { label: "Zero-Drop Migrations", detail: "Safe redesigns, domain moves, and URL restructures" },
            ],
          },
          {
            slug: "link-building",
            name: "Link Building",
            icon: "link",
            tagline: "Earn authoritative, white-hat backlinks",
            description:
              "Strengthen domain authority and outrank competitors through ethical digital PR, editorial outreach, linkable assets, and strategic guest placements.",
            cta: "Build Domain Authority",
            idealFor: "Brands competing in tough niches that need stronger off-page trust signals.",
            deliverables: [
              "Competitor backlink & anchor-text profile audit",
              "Manual white-hat outreach to relevant publications",
              "Linkable research, data studies & resource assets",
              "Toxic link monitoring & monthly link reporting",
            ],
            focusAreas: [
              { label: "Editorial Quality", detail: "Contextual placements on vetted, niche-relevant sites" },
              { label: "Natural Anchor Mix", detail: "Safe, sustainable authority growth over time" },
              { label: "Competitive Edge", detail: "Close the authority gap against top SERP rivals" },
            ],
          },
        ],
      },
      {
        slug: "ai-marketing",
        name: "AI Marketing",
        image: image2,
        icon: "bot",
        description:
          "Take your marketing to the next level with smart solutions for research, content and automation as well as gain valuable insights for your campaigns. We provide intelligent strategies that help you stay ahead of the competition.",
        cta: "Unlock Your AI Advantage",
      },
      {
        slug: "ai-search-optimization",
        name: "AI Search Optimization",
        image: image4,
        icon: "sparkles",
        description:
          "Optimize your content to enhance your brand's visibility on AI-powered search platforms. Provide the right information and utilize structured data to improve your search presence.",
        cta: "Boost Your AI Visibility",
      },
      {
        slug: "performance-marketing",
        name: "Performance Marketing",
        image: image3,
        icon: "chart",
        description:
          "Gain a competitive edge in the marketplace with winning ads and campaigns powered by AI.",
        cta: "Maximize Your ROI",
      },
      {
        slug: "content-marketing",
        name: "Content Marketing",
        image: image5,
        icon: "pen",
        description:
          "Blog away the competition with our comprehensive and intelligent AI-powered content marketing solutions.",
        cta: "Make Your Content Count",
      },
      {
        slug: "social-media-marketing",
        name: "Social Media Marketing",
        image: image1,
        icon: "share",
        description:
          "Increase your brand presence across all major social media channels by crafting compelling content with us. We help raise brand awareness and develop quality leads.",
        cta: "Amplify Your Brand",
      },
      {
        slug: "conversion-rate-optimization",
        name: "Conversion Rate Optimization (CRO)",
        image: image3,
        icon: "gauge",
        description:
          "Increase the number of customers from your website by using our conversion rate optimization. We improve your site's user experience and increase the number of leads and sales.",
        cta: "Increase Your Conversions",
      },
      {
        slug: "marketing-automation",
        name: "Marketing Automation",
        image: image2,
        icon: "workflow",
        description:
          "By using our strategic and result-driven AI marketing automation tool, we help you to automate all the work of digital marketing including SEO, and content writing.",
        cta: "Automate Your Workflow",
      },
      {
        slug: "white-label-digital-marketing",
        name: "White Label Digital Marketing",
        image: image5,
        icon: "layers",
        description:
          "Build your client base by using our digital marketing services, which include SEO and content, social media and advertisement services, all under your brand.",
        cta: "Scale Your Agency",
      },
    ],
  },
  development: {
    label: "Development",
    services: [
      {
        slug: "web-development",
        name: "Web Development",
        image: image1,
        icon: "globe",
        description:
          "Build your high-performing website using cutting-edge technology and modern design to deliver a seamless, and engaging user experience.",
        cta: "Elevate Your Website",
      },
      {
        slug: "application-development",
        name: "Application Development",
        image: image2,
        icon: "app",
        description:
          "Build intelligent apps with us to improve your business' workflows and processes. Leverage the latest technology to deliver a seamless, intuitive, and an engaging user experience.",
        cta: "Bring Your App to Life",
      },
      {
        slug: "software-development",
        name: "Software Development",
        image: image3,
        icon: "code",
        description:
          "We develop scalable and reliable software solutions that fit your business needs. Using state-of-the-art technology, we can help you streamline operations and achieve increased productivity.",
        cta: "Develop Your Software",
      },
      {
        slug: "iot-application-development",
        name: "IoT Application Development",
        image: image4,
        icon: "network",
        description:
          "Link devices, systems and applications using intelligent IoT solutions. Monitor everything in real time and increase efficiency using connected solutions.",
        cta: "Link Your Business",
      },
      {
        slug: "devops",
        name: "DevOps",
        image: image5,
        icon: "cloud",
        description:
          "Faster and more efficient software development and deployment with streamlined DevOps practices. Increased collaboration and automation in order to build reliable systems.",
        cta: "Accelerate Your Development",
      },
      {
        slug: "ai-development",
        name: "AI Development",
        image: image2,
        icon: "bot",
        description:
          "Revolutionize business operations with intelligent AI solutions. Benefit from machine learning, automation and advanced AI technologies to make smarter decisions.",
        cta: "Learn More About AI Solutions",
      },
      {
        slug: "white-label-software-development",
        name: "White-Label Software Development",
        image: image3,
        icon: "layers",
        description:
          "Increase your services by providing your clients with custom software solutions under your brand. Expand your portfolio, reach more customers and develop your business without handling the whole development process.",
        cta: "Develop Your Software Business",
      },
    ],
  },
};

export const services = Object.values(serviceCategories).flatMap(
  (category) => category.services
);
