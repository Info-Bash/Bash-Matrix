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
