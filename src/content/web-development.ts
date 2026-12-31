import { Globe, MessagesSquare, ShieldCheck, Store } from "lucide-react";

export const websiteBenefits = [
  { icon: ShieldCheck, title: "Build Credibility", text: "Establish trust with a professional online presence." },
  { icon: Globe, title: "Expand Your Reach", text: "Make your business accessible to customers beyond your immediate location." },
  { icon: Store, title: "Showcase Your Business", text: "Present your services, products and expertise professionally." },
  { icon: MessagesSquare, title: "Create More Opportunities", text: "Give potential customers a convenient way to enquire and engage." },
];

export const websiteTypes = [
  { id: "business", title: "Business Websites", text: "Professional websites for businesses, entrepreneurs and service providers looking to establish a strong online presence." },
  { id: "corporate", title: "Corporate Websites", text: "Structured and professional websites for companies, organisations and established brands." },
  { id: "portfolio", title: "Portfolio Websites", text: "Personal and professional websites designed to showcase projects, expertise, achievements and work." },
  { id: "landing", title: "Landing Pages", text: "Purpose-driven pages designed around specific campaigns, products, services and conversion goals." },
  { id: "blog", title: "Blog & Content Websites", text: "Content-driven platforms with manageable publishing systems for sharing information and engaging audiences." },
  { id: "custom", title: "Custom Website Solutions", text: "Tailored website experiences developed around unique business requirements and functionality." },
] as const;

export type WebsiteTypeId = (typeof websiteTypes)[number]["id"];

export const developmentApproaches = [
  {
    id: "wordpress",
    title: "WordPress Development",
    text: "Build a professional website with a powerful content management system that makes managing your website easier.",
    capabilities: ["Custom WordPress theme development.", "Business and corporate websites.", "Content management integration.", "Plugin and functionality integration.", "Website customisation and optimisation."],
  },
  {
    id: "custom",
    title: "Custom Web Development",
    text: "For projects that require greater flexibility, custom functionality and a more tailored technical architecture.",
    capabilities: ["React and Next.js development.", "Custom website interfaces.", "Interactive web experiences.", "API and third-party integrations.", "Scalable application architecture."],
  },
] as const;

export const capabilities = [
  { id: "responsive", title: "Responsive by Design", text: "Websites that adapt beautifully to desktops, tablets and mobile devices." },
  { id: "performance", title: "Performance Optimisation", text: "Efficient development practices that support faster loading and smoother experiences." },
  { id: "seo", title: "SEO Foundations", text: "Search-engine-friendly structure, metadata, crawlability and technical SEO implementation." },
  { id: "security", title: "Security & Reliability", text: "Appropriate security practices and reliable implementation to help protect websites." },
  { id: "architecture", title: "Scalable Architecture", text: "Well-structured solutions that can accommodate future improvements and growing requirements." },
  { id: "experience", title: "User-Focused Experience", text: "Intuitive navigation, thoughtful layouts and interactions that make websites easier to use." },
] as const;

export type CapabilityId = (typeof capabilities)[number]["id"];

export const processStages = [
  { id: "discovery", title: "Discovery & Consultation", text: "We learn about your business, goals, audience and project requirements to understand exactly what you need." },
  { id: "planning", title: "Planning & Strategy", text: "We define the project structure, functionality, technology and development roadmap." },
  { id: "build", title: "Design & Development", text: "We bring the project to life, developing the website around your requirements and brand identity." },
  { id: "testing", title: "Testing & Refinement", text: "We test functionality, responsiveness, performance and compatibility, making necessary improvements before launch." },
  { id: "launch", title: "Deployment & Launch", text: "We prepare your website for production, configure the necessary deployment settings and make it publicly accessible." },
] as const;

export type ProcessStageId = (typeof processStages)[number]["id"];

export const differentiators = [
  { id: "needs", title: "Solutions Built Around Your Needs", text: "We take time to understand your business and develop solutions that align with your specific goals and requirements." },
  { id: "flexibility", title: "Technical Flexibility", text: "From WordPress to custom development, we choose suitable technologies based on what your project actually needs." },
  { id: "communication", title: "Clear Communication", text: "Stay informed throughout your project with clear discussions, updates and collaborative decision-making." },
  { id: "detail", title: "Attention to Detail", text: "We pay attention to the details that make a website functional, polished and enjoyable to use." },
  { id: "support", title: "Support Beyond Launch", text: "Optional maintenance and technical support help clients keep their websites running and evolving after delivery." },
] as const;

export const faqs = [
  { id: "types", question: "What types of websites does BASH MATRIX develop?", answer: "We develop business websites, corporate websites, portfolio websites, landing pages, blogs and content platforms, as well as custom website solutions tailored to specific business requirements." },
  { id: "approach", question: "Do you build websites using WordPress or custom technologies?", answer: "We offer both WordPress and custom web development. The right approach depends on your project requirements, desired functionality, flexibility and long-term goals." },
  { id: "timeline", question: "How long does it take to develop a website?", answer: "Development timelines depend on the size, complexity and functionality of the project. After understanding your requirements, we'll provide an estimated timeline before development begins." },
  { id: "cost", question: "How much does a professional website cost?", answer: "Website pricing depends on the project scope, features, technology and level of customisation required. Contact us with your requirements for a project-specific quotation." },
  { id: "mobile", question: "Will my website work on mobile devices?", answer: "Yes. We develop responsive websites designed to adapt to different screen sizes, including smartphones, tablets and desktop computers." },
  { id: "manage", question: "Can I manage and update my website myself?", answer: "Depending on the development approach, we can provide content management functionality that allows you to manage website content and make supported updates." },
  { id: "hosting", question: "Do you help with domain names and hosting?", answer: "We can guide you through the domain and hosting requirements for your project and assist with the necessary setup." },
  { id: "maintenance", question: "Do you provide website maintenance after launch?", answer: "Yes. We offer optional website maintenance and technical support, which can include updates, security monitoring, bug fixes and performance optimisation." },
  { id: "redesign", question: "Can you redesign or improve an existing website?", answer: "Yes. We can help improve existing websites through redesigns, functionality enhancements, performance improvements and technical updates, depending on the project's requirements." },
] as const;

export const featuredProjects = [
  {
    name: "Animal Solutions Group",
    category: "Animal Health & Product Solutions",
    description: "A professional WordPress website presenting animal health products and specialised solutions for independent retailers, zoos and aquariums.",
    features: ["Reptile and fish product focus", "Bulk and volume pricing information", "Product catalogue and customer accounts", "Testimonials and contact details"],
    platform: "WordPress",
    url: "https://www.animalsolutionsgroup.com/",
    image: "/images/projects/animal-solutions.webp",
    alt: "Animal Solutions Group homepage: aquarium hero reading Innovative Solutions for Animal Health & Wellness",
    tint: "#2585d0",
  },
  {
    name: "Custom Handiwork",
    category: "Residential Home Services",
    description: "A modern service-business website designed to present residential improvement solutions, showcase service offerings and encourage potential customers to request quotations.",
    features: ["Prominent service showcase", "Individual service categories", "Quote-request calls to action", "Customer reviews and contact details"],
    platform: null,
    url: "https://customhandiwork.vercel.app/",
    image: "/images/projects/custom-handiwork.webp",
    alt: "Custom Handiwork homepage: living room hero reading Exquisite Comfort with a Get a Quote button",
    tint: "#8b3d22",
  },
] as const;
