export const SITE_CONFIG = {
  name: "Stenar Trading PLC",
  description: "Your trusted partner in international trade and business solutions.",
  contactEmail: "info@stenartrading.com",
  contactPhone: "+123 456 7890",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Service", href: "/services" },
];

export const Values = [
  {
    icon:"/icons/excellence-svgrepo-com-1.svg" , 
    title: "Client Centric Excellence",
    description: "We design and deliver solutions tailored to our clients’ objectives, ensuring measurable impact and long term value.",
  },
  {
    icon: "/icons/application-effect-svgrepo-com-1.svg",
    title: "Integrity & Confidentiality",
    description: "We operate with the highest standards of professional ethics, accountability, and data confidentiality.",
  },
  {
    icon : "/icons/idea-svgrepo-com--1--1.svg",
    title: "Innovation & Reliability",
    description: "We combine innovative thinking with dependable execution to deliver practical, scalable, and future ready solutions.",
  },
]

export const Services = [
  {
    icon: "/images/outsourcing.jpeg",
    image: "/images/service_img_1.png",
    title: "OutSourcing",
    description: "Comprehensive business process outsourcing including HR management, payroll, Tax Reporting, sales and marketing workforce, IT support, and project outsourcing.",
    href: "/services/outsourcing"
  },
  {
    icon: "/images/marketing.jpeg",
    image: "/images/service_img_2.png",
    title: "Market and Communication",
    description: "Strategic branding, advertising, digital marketing, fundraising campaigns, sales support, and communication consultancy for organizations and institutions.",
    href:"/services/marketingandcommunication"
  },
  {
    icon: "/images/Robots_Should_Replace_Beasts_of_Burden,_Not_Humans,_Tepper_Faculty.svg",
    image: "/images/service_img_3.png",
    title: "Technology Solutions",
    description: "Custom website development, software and system development, ERP, CRM, LMS, inventory systems, e-commerce platforms, and system integration services.",
    href:"/services/technology"
  },
  {
    icon: "/images/academy.jpeg",
    image: "/images/service_img_4.png",
    title: "Accademy and Capacity Building",
    description: "Practical corporate and professional training programs in sales, marketing, digital skills, project management, entrepreneurship, IFRS, E-Tax, and regulatory compliance.",
    href:"/services/academy"
  },
  {
    icon: "/images/service_img_5.png",
    image: "/images/service_img_5.png",
    title: "Event Management",
    description: " Professional management of corporate and public events including conferences, summits, exhibitions, panel discussions, and stakeholder meetings.",
    href:"/services/eventmanagement"
  },
  {
    icon: "/images/invest.jpeg",
    image: "/images/service_img_6.png",
    title: "Investment, Business & Social  Affairs Consultancy",
    description: " Business advisory, investment facilitation, market entry support, taxation, project management consultancy, human capital consulting, and community development advisory.",
    href:"/services/investment"
  },
  {
    icon: "/images/startup.jpeg",
    image: "/images/service_img_7.png",
    title: "Startup and Project Incubation",
    description: " End-to-end startup and project incubation services from idea validation and legal setup to systems development, staffing, and operational launch.",
    href:"/services/startupincubation"
  },
]

export const Testimonials = [
  {

    id: 1,
    image : "/images/big_testimonial.png",
    title : "Kiya Sibhat",
    subtitle : "President, Born Again Charity Association",
    content : " Hello my name is kiya and i have been using stenar for almost 5 years and it change how i live and do my buisness  so i recommend it to anyone who is looking an easy way to develop his/hers business",
    featured : true
  },
  {
    id: 2,
    image : "/images/mini_testimonial_1.png",
    title : "Tinsae Bizuneh",
    subtitle : "Founder, Tina Wright Loss",
    content : " i do not like to brag about things but stenar is so good i can not stay quite i partneres with stenar 2 years ago and from that time my profits have been growing exponentially",
    featured : false
  },
  {
    id: 3,
    image : "/images/mini_testimonial_2.png",
    title : "Selamawit Demissie ",
    subtitle : "Founder, Fidel Tutorial ",
    content : "i have no saying this is jst to test whether the website is working or not i plan to parner with stenar because i heard a lot of good things about them i hope my business grow with them becasue i am having trouble on getting to people and finding customer so that is why i am considering stenar ",
    featured : false
  },
  {
    id: 4,
    image : "/images/mini_testimonial_3.png",
    title : "Elshaday Aklilu",
    subtitle : "CEO, Afriquick Delivery PLC",
    content : "aisdfiadjcjhasdjnv asdnuhapfupoahf asdjnjvhafourh unaoufh natnael tesfayte tekalign alemu kidane mariam i do not know what comes after that but i am sure it would not be something cool it would be some old ethiopian name ",
    featured : false
  },
]

export const FOOTER_LINKS = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "#" }, // Placeholder
      { label: "Privacy Policy", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Case Studies", href: "#" },
      { label: "Support", href: "/contact" },
    ],
  },
];

export const blogs = [
  {
    id: 1,
    slug: "sustainable-infrastructure-ethiopia", // CRITICAL FOR ROUTING
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
    thumbnail: "https://images.unsplash.com/photo-1503387762-592deb58ef4e", // Added for backend consistency
    title: "Building Sustainable Infrastructure in Ethiopia",
    description: "How modern construction practices are shaping long-term infrastructure development across Ethiopia.",
    content: `Sustainable infrastructure is no longer a luxury—it is a necessity for rapidly growing economies like Ethiopia. At Stenar, we believe infrastructure should serve both present needs and future generations.
    
    Over the past decade, Ethiopia has experienced significant urban expansion, population growth, and industrial development. These changes demand construction solutions that are efficient, durable, and environmentally responsible.
    
    Stenar integrates sustainable design principles into every phase of construction. From material selection to energy-efficient planning, our approach reduces environmental impact while maintaining structural integrity. One major focus area is the use of locally sourced materials. By minimizing transportation costs and supporting local suppliers, projects become more economical and environmentally friendly.
    
    Water management is another critical concern. Our engineering teams design drainage systems that reduce flooding risks and protect nearby ecosystems. Additionally, we adopt modern construction technologies that reduce waste and improve precision. This not only shortens project timelines but also enhances safety on-site.
    
    Sustainability also extends to community impact. We prioritize projects that create local employment and skills development opportunities. Looking forward, Stenar continues to invest in research and innovation. Our goal is to contribute to Ethiopia’s development while preserving its natural resources. Sustainable infrastructure is not just about buildings—it’s about building trust, resilience, and long-term value.`,
    gallery: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5",
      "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67b"
    ],
    category: "Infrastructure",
    featured: true,
    published: true,
    publishedAt: "Sunday, 1 Jan 2023",
    author: "Josua Nash",
  },

  {
    id: 2,
    slug: "engineering-excellence-workflow",
    image: "https://images.unsplash.com/photo-1581091870627-3b6c2b1f8c4f",
    thumbnail: "https://images.unsplash.com/photo-1581091870627-3b6c2b1f8c4f",
    title: "Engineering Excellence: Inside Stenar’s Project Workflow",
    description: "A deep look into how Stenar plans, executes, and delivers complex engineering projects.",
    content: `Engineering excellence is the backbone of every successful construction project. At Stenar, a structured workflow ensures quality, safety, and efficiency from start to finish.
    
    Each project begins with extensive feasibility studies. Our engineers assess technical requirements, environmental factors, and budget constraints. Detailed planning follows, where timelines, resources, and risk mitigation strategies are defined. This phase allows us to anticipate challenges before construction begins.
    
    During execution, cross-functional teams collaborate closely. Engineers, site managers, and safety officers maintain constant communication. Quality control is embedded at every stage. Materials are tested, processes are reviewed, and standards are strictly enforced.
    
    Technology plays a major role in project monitoring. Digital tools help track progress, manage resources, and ensure transparency. Safety remains a top priority. Regular training sessions and site inspections minimize risks for workers and stakeholders.
    
    Once construction is complete, thorough inspections are conducted before handover. This guarantees that every project meets Stenar’s high standards. Our workflow is designed not just to deliver projects—but to deliver confidence and reliability.`,
    gallery: [],
    category: "Engineering",
    featured: false,
    published: true,
    publishedAt: "Wednesday, 15 Mar 2023",
    author: "Abel Tesfaye",
  },

  {
    id: 3,
    slug: "urban-development-trends",
    image: "https://images.unsplash.com/photo-1560185008-b033106af5c3",
    thumbnail: "https://images.unsplash.com/photo-1560185008-b033106af5c3",
    title: "Urban Development Trends Shaping Ethiopian Cities",
    description: "Exploring modern urban planning trends and how they influence construction strategies.",
    content: `Ethiopian cities are evolving rapidly due to population growth and economic expansion. Urban development now requires smarter planning and innovative construction solutions. Mixed-use developments are becoming increasingly popular. These projects combine residential, commercial, and public spaces into efficient urban hubs.
    
    Transportation infrastructure is another major focus. Roads, bridges, and pedestrian-friendly designs improve connectivity and mobility. Green spaces are gaining attention in urban planning. Parks and recreational areas enhance quality of life and environmental health.
    
    Stenar aligns its projects with these emerging trends. We collaborate with planners and local authorities to ensure harmony with city master plans. Modern architectural designs now emphasize flexibility and sustainability. Buildings must adapt to changing needs while minimizing environmental impact.
    
    Urban development is not just about construction—it’s about livability. Smart design creates cities that are functional, inclusive, and resilient. Stenar remains committed to shaping Ethiopia’s urban future responsibly.`,
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
      "https://images.unsplash.com/photo-1449824913929-4bce42b8f53f"
    ],
    category: "Urban Development",
    featured: false,
    published: true,
    publishedAt: "Monday, 10 Apr 2023",
    author: "Hanna Mekonnen",
  },

  {
    id: 4,
    slug: "technology-modern-construction",
    image: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6",
    thumbnail: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6",
    title: "The Role of Technology in Modern Construction",
    description: "How digital tools and innovation are transforming construction projects at Stenar.",
    content: `Technology has revolutionized the construction industry worldwide. At Stenar, innovation is integrated into every project phase. Digital modeling allows precise visualization before construction begins. This reduces errors and improves decision-making.
    
    Project management software enhances coordination across teams. Schedules, budgets, and resources are tracked in real time. Drones and modern surveying tools improve site analysis and safety. They provide accurate data while reducing manual risks.
    
    Automation and prefabrication also speed up construction timelines. These methods improve consistency and reduce material waste. Technology empowers better communication with clients and stakeholders. Progress updates and reports are delivered transparently.
    
    As technology evolves, Stenar continues to adapt and invest. Innovation ensures we stay competitive and deliver superior results.`,
    gallery: [],
    category: "Technology",
    featured: false,
    published: true,
    publishedAt: "Friday, 5 May 2023",
    author: "Daniel Kassa",
  },

  {
    id: 5,
    slug: "health-safety-standards",
    image: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67b",
    thumbnail: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67b",
    title: "Health and Safety Standards on Construction Sites",
    description: "Why safety-first culture is essential in large-scale construction projects.",
    content: `Construction sites involve complex operations and potential risks. At Stenar, health and safety are non-negotiable priorities. Every project begins with a comprehensive safety assessment. Potential hazards are identified and mitigation plans are developed.
    
    Workers receive continuous safety training. This ensures awareness and compliance with best practices. Protective equipment is mandatory across all sites. Regular inspections ensure equipment quality and availability.
    
    Safety officers monitor daily operations. Immediate corrective actions are taken when risks are identified. A strong safety culture boosts productivity and morale. Workers perform better when they feel protected.
    
    Stenar complies with national and international safety standards. Our commitment goes beyond regulations—it’s about responsibility.`,
    gallery: [],
    category: "Safety",
    featured: false,
    published: true,
    publishedAt: "Tuesday, 6 Jun 2023",
    author: "Samuel Getachew",
  },

  {
    id: 6,
    slug: "quality-materials-matter",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156",
    thumbnail: "https://images.unsplash.com/photo-1494526585095-c41746248156",
    title: "Why Quality Materials Matter in Construction",
    description: "Understanding the impact of material selection on durability and cost.",
    content: `The quality of construction materials directly affects project longevity. At Stenar, material selection is a critical decision. High-quality materials ensure structural stability. They reduce maintenance costs over the building’s lifespan.
    
    We carefully evaluate suppliers and sources. Consistency and compliance with standards are mandatory. Local materials are prioritized when possible. This supports the economy and reduces environmental impact.
    
    Testing and verification processes guarantee reliability. Only approved materials are used on-site. Quality materials also improve safety and aesthetics. They contribute to overall project excellence.`,
    gallery: [],
    category: "Construction",
    featured: false,
    published: true,
    publishedAt: "Thursday, 20 Jul 2023",
    author: "Mekdes Alemu",
  },

  {
    id: 7,
    slug: "project-management-best-practices",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625",
    thumbnail: "https://images.unsplash.com/photo-1487958449943-2429e8be8625",
    title: "Project Management Best Practices at Stenar",
    description: "How structured management ensures timely and successful project delivery.",
    content: `Effective project management is essential in construction. Stenar follows proven methodologies to ensure success. Clear objectives are defined at the start. This aligns expectations among all stakeholders.
    
    Resource planning ensures optimal utilization. Delays and cost overruns are minimized. Communication remains consistent throughout the project lifecycle. Transparency builds trust and accountability.
    
    Risk management strategies anticipate challenges. Proactive solutions prevent major disruptions. Our project managers are trained professionals. Their expertise drives efficiency and quality.`,
    gallery: [],
    category: "Management",
    featured: false,
    published: true,
    publishedAt: "Monday, 14 Aug 2023",
    author: "Yonatan Bekele",
  },

  {
    id: 8,
    slug: "commercial-construction-needs",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    thumbnail: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    title: "Commercial Construction: Meeting Business Needs",
    description: "Designing and delivering functional commercial spaces across Ethiopia.",
    content: `Commercial construction requires a balance of functionality and aesthetics. Businesses need spaces that support operations and growth. Stenar collaborates closely with clients. Understanding business needs shapes design decisions.
    
    Efficient layouts enhance productivity. Flexible spaces allow future expansion. Durability and safety remain top priorities. Commercial buildings must withstand heavy use. Modern design adds value and brand presence. Architecture reflects professionalism and trust.`,
    gallery: [],
    category: "Commercial",
    featured: false,
    published: true,
    publishedAt: "Wednesday, 6 Sep 2023",
    author: "Ruth Solomon",
  },

  {
    id: 9,
    slug: "environmental-responsibility",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5",
    thumbnail: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5",
    title: "Environmental Responsibility in Construction",
    description: "How Stenar reduces environmental impact through smart practices.",
    content: `Environmental responsibility is integral to modern construction. Stenar adopts eco-conscious practices across projects. Waste reduction strategies minimize environmental harm. Recycling and efficient material use are standard.
    
    Energy-efficient designs lower operational costs. They also reduce carbon footprints. Water conservation measures protect local resources. Sustainable drainage systems are implemented. Environmental compliance ensures long-term sustainability. Responsible construction benefits everyone.`,
    gallery: [],
    category: "Sustainability",
    featured: false,
    published: true,
    publishedAt: "Friday, 13 Oct 2023",
    author: "Fitsum Desta",
  },

  {
    id: 10,
    slug: "stenar-vision-ethiopia-future",
    image: "https://images.unsplash.com/photo-1505842465776-3ac2696a1c29",
    thumbnail: "https://images.unsplash.com/photo-1505842465776-3ac2696a1c29",
    title: "Stenar’s Vision for Ethiopia’s Future",
    description: "A commitment to innovation, quality, and national development.",
    content: `Stenar envisions a future built on strong foundations. Our mission aligns with Ethiopia’s development goals. Innovation drives our construction philosophy. We embrace new ideas and technologies.
    
    Quality remains our defining standard. Every project reflects professionalism and care. Community impact matters deeply to us. We aim to create lasting value beyond buildings. Through dedication and expertise, Stenar contributes to progress. The future is built today—and we are proud to be part of it.`,
    gallery: [],
    category: "Company",
    featured: true,
    published: true,
    publishedAt: "Sunday, 3 Dec 2023",
    author: "Stenar Editorial Team",
  },
];


export const SOCIALS = [
  { platform: "facebook", href: "https://facebook.com" },
  { platform: "instagram", href: "https://instagram.com" },
  { platform: "twitter", href: "https://twitter.com" },
  { platform: "linkedin", href: "https://linkedin.com" },
  { platform: "youtube", href: "https://youtube.com" },
  { platform: "telegram", href: "https://t.me/stenar" },
];