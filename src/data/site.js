// Single source of truth for every page's content.

export const COMPANY = {
  name: 'MICodeX',
  tagline: 'Innovative Software Solutions',
  phone: '8975795159',
  phoneIntl: '918975795159',
  email: 'ishapatil298@gmail.com',
  address: 'Maharashtra, Pune',
  portfolio: 'https://ishpatil.netlify.app/',
  since: '2023'
}

export const WHATSAPP_URL = `https://wa.me/${COMPANY.phoneIntl}?text=${encodeURIComponent(
  "Hi MICodeX, I'd like to discuss a project."
)}`

export const STATS = [
  { n: 20, suffix: '+', label: 'Happy Clients' },
  { n: 50, suffix: '+', label: 'Projects Delivered' },
  { n: 12, suffix: '+', label: 'Technologies' },
  { n: 100, suffix: '%', label: 'On-Time Delivery' }
]

export const TECH = [
  'React', 'Next.js', 'Angular', 'Node.js', 'Express', 'MongoDB', 'MySQL',
  'AWS', 'Azure', 'Google Cloud', 'Docker', 'Firebase', 'Python',
  'TypeScript', 'Spring Boot', 'React Native'
]

export const TECH_GROUPS = [
  { title: 'Frontend', icon: 'bi-window-stack', items: ['React', 'Next.js', 'Angular', 'TypeScript', 'Tailwind', 'Bootstrap'] },
  { title: 'Backend', icon: 'bi-hdd-network', items: ['Node.js', 'Express', 'Spring Boot', 'Java', 'Python', 'REST / GraphQL'] },
  { title: 'Database', icon: 'bi-database', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase', 'Redis'] },
  { title: 'Cloud & DevOps', icon: 'bi-cloud-arrow-up', items: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'CI/CD', 'Netlify'] }
]

export const SERVICES = [
  {
    slug: 'website-development',
    icon: 'bi-code-slash',
    title: 'Website Development',
    short: 'Custom responsive websites built with modern frameworks, tailored to your brand.',
    description:
      'We design and build fast, responsive, SEO-ready websites with React, Next.js or Angular. Every build is mobile-first, accessible and tuned for Core Web Vitals so your visitors never wait.',
    points: ['Responsive & mobile-first', 'SEO-ready markup', 'CMS integration', 'Performance tuned']
  },
  {
    slug: 'mobile-app-development',
    icon: 'bi-phone',
    title: 'Mobile App Development',
    short: 'Native and hybrid apps for iOS and Android with exceptional user experience.',
    description:
      'From MVP to store launch — React Native and native builds with offline support, push notifications and clean, tested architecture that scales with your users.',
    points: ['iOS & Android', 'React Native / Native', 'Push notifications', 'App Store launch']
  },
  {
    slug: 'software-solutions',
    icon: 'bi-server',
    title: 'Software Solutions',
    short: 'Bespoke software for your unique business challenges, from CRM to automation.',
    description:
      'Custom internal tools, CRMs, dashboards, billing systems and workflow automation — built around how your team actually works, not around a template.',
    points: ['CRM & ERP', 'Dashboards & reporting', 'Workflow automation', 'Third-party integrations']
  },
  {
    slug: 'ecommerce-development',
    icon: 'bi-bag-check',
    title: 'E-commerce Development',
    short: 'Online stores with secure payments, inventory management and smooth checkout.',
    description:
      'Complete storefronts with product catalogues, cart, secure payment gateways, order tracking and an admin panel your team can actually run without us.',
    points: ['Payment gateways', 'Inventory management', 'Admin panel', 'Order tracking']
  },
  {
    slug: 'seo-optimization',
    icon: 'bi-graph-up-arrow',
    title: 'SEO Optimization',
    short: 'Strategies that improve visibility, drive organic traffic and increase conversions.',
    description:
      'Technical SEO audits, on-page optimisation, structured data, speed work and content strategy — measured against rankings and real traffic, not vanity metrics.',
    points: ['Technical audits', 'On-page & schema', 'Speed optimisation', 'Monthly reporting']
  },
  {
    slug: 'cloud-services',
    icon: 'bi-cloud',
    title: 'Cloud Services',
    short: 'Scalable cloud setup, migration and management on AWS, Azure and Google Cloud.',
    description:
      'Cloud architecture, migration and cost optimisation with CI/CD pipelines, monitoring and backups so your product stays online and your bills stay predictable.',
    points: ['Cloud migration', 'CI/CD pipelines', 'Monitoring & backups', 'Cost optimisation']
  }
]

export const PROJECTS = [
  {
    title: 'Harshil Enterprises',
    category: 'Website',
    year: '2026',
    domain: 'harshilenterprises.in',
    description:
      'Complete brand package for a precision fasteners manufacturer — logo, catalogue, visiting card plus a website with filterable products and enquiry flow.',
    technologies: ['React', 'React Router', 'Vite'],
    image: '/assets/img/harshil.webp',
    link: 'https://harshilenterprises.in/',
    external: true,
    deliverables: [
      { label: 'Logo', icon: 'bi-palette', href: '/assets/img/harshil-logo.jpg' },
      { label: 'Catalogue', icon: 'bi-journal-richtext', href: '/assets/docs/harshil-catalogue.pdf' },
      { label: 'Visiting Card', icon: 'bi-person-vcard', href: '/assets/docs/harshil-visiting-card.pdf' }
    ]
  },
  {
    title: 'Suryapunjah Grid Energy',
    category: 'Website',
    year: '2026',
    domain: 'suryapunjahgridenergy.com',
    description:
      'Corporate website for an Ahmedabad solar EPC firm — ground-mounted plants and Balance of System from 0.1 MW to utility scale, with services, project showcase, directors and a quote flow.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
    image: '/assets/img/suryapunjah.webp',
    link: 'https://suryapunjahgridenergy.com/',
    external: true
  },
  {
    title: 'Rana Exports & Logistics',
    category: 'Website',
    year: '2026',
    domain: 'ranaexports.in',
    description:
      'Premium brand site for a live livestock export and logistics network — an APEDA-compliant farm-to-port supply chain told through animated sections, data charts and a partner enquiry flow.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'Recharts'],
    image: '/assets/img/rana.webp',
    link: 'https://ranaexports.in/',
    external: true
  },
  {
    title: 'Swami Green Energy',
    category: 'Website',
    year: '2025',
    domain: 'swamigreen.com',
    description:
      'Professional solar energy company website with comprehensive service information, project showcase and contact details.',
    technologies: ['React', 'TypeScript', 'Bootstrap'],
    image: '/assets/img/swami.webp',
    link: 'https://swamigreen.com/',
    external: true
  },
  {
    title: 'Marconi Renew Energy',
    category: 'Website',
    year: '2025',
    domain: 'marconirenewenergy.com',
    description:
      'Solar energy solutions site showcasing EHV lines & substations services with interactive navigation and rich project pages.',
    technologies: ['React', 'TypeScript', 'Bootstrap'],
    image: '/assets/img/marconi.webp',
    link: 'https://marconirenewenergy.com/',
    external: true
  },
  {
    title: 'SkillFit',
    category: 'Full Stack',
    year: '2024',
    domain: 'skillfit — case study',
    description:
      'Student assessment and career recommendation platform with job matching, competency tracking and performance analytics.',
    technologies: ['React', 'Spring Boot', 'Java'],
    image: '/assets/img/skillfit.jpeg',
    link: '/contact',
    external: false
  },
  {
    title: 'EMART E-Commerce',
    category: 'E-commerce',
    year: '2024',
    domain: 'ishaemart.netlify.app',
    description:
      'Full e-commerce platform with REST API, CRUD operations, user profiles, product catalogue, payments and an admin panel.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'Stripe'],
    image: '/assets/img/emart.webp',
    link: 'https://ishaemart.netlify.app/',
    external: true
  },
  {
    title: 'Professional Service Provider',
    category: 'Full Stack',
    year: '2024',
    domain: 'service portal — case study',
    description:
      'Responsive web-services portal where users browse services and reach out through an integrated contact workflow.',
    technologies: ['React', 'Spring', 'MongoDB'],
    image: '/assets/img/Service.png',
    link: '/contact',
    external: false
  }
]

export const PROJECT_FILTERS = ['All', 'Website', 'Full Stack', 'E-commerce']

export const WHY_US = [
  {
    icon: 'bi-star-fill',
    title: 'Quality First',
    desc: 'Every line of code is reviewed and tested. We follow industry best practices so what we ship stays maintainable.'
  },
  {
    icon: 'bi-people-fill',
    title: 'Client Focused',
    desc: 'You talk to the people building your product. No account-manager telephone game, no surprise invoices.'
  },
  {
    icon: 'bi-lightning-charge-fill',
    title: 'Fast Delivery',
    desc: 'Short, transparent iterations. You see working software every week, not a status report.'
  },
  {
    icon: 'bi-shield-check',
    title: 'Built to Last',
    desc: 'Modern, scalable architecture with documentation and handover — you own everything we build.'
  }
]

export const PROCESS = [
  {
    num: '01',
    title: 'Discover & Strategize',
    desc: 'We dig into your goals, users and market to define a solution that actually moves the needle.'
  },
  {
    num: '02',
    title: 'Design & Prototype',
    desc: 'Wireframes and interactive prototypes so you can see and feel the product before a line of code is written.'
  },
  {
    num: '03',
    title: 'Develop & Test',
    desc: 'Modern, scalable engineering shipped in fast, transparent iterations with testing at every step.'
  },
  {
    num: '04',
    title: 'Launch & Grow',
    desc: 'We deploy, monitor and keep optimising so your product performs long after launch day.'
  }
]

export const VALUES = [
  { icon: 'bi-star-fill', label: 'Quality First' },
  { icon: 'bi-people-fill', label: 'Client Focused' },
  { icon: 'bi-award-fill', label: 'Certified Team' },
  { icon: 'bi-lightning-charge-fill', label: 'Fast Delivery' }
]

export const CONTACT_DETAILS = [
  { icon: 'bi-geo-alt', label: 'Address', value: COMPANY.address },
  { icon: 'bi-telephone', label: 'Call Us', value: COMPANY.phone, href: `tel:${COMPANY.phone}` },
  { icon: 'bi-envelope', label: 'Email Us', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  { icon: 'bi-clock', label: 'Working Hours', value: 'Mon – Sat · 9:00 AM – 7:00 PM' }
]

export const FAQS = [
  {
    q: 'How long does a typical project take?',
    a: 'A marketing website usually ships in 2–4 weeks. Web apps and e-commerce platforms run 6–12 weeks depending on scope. You get a firm timeline after the discovery call.'
  },
  {
    q: 'Do you work with businesses outside Pune?',
    a: 'Yes. We work with clients across India and overseas. Everything runs over calls, shared boards and weekly demos.'
  },
  {
    q: 'Will I own the code?',
    a: 'Completely. You get the full repository, deployment access and documentation at handover — no lock-in.'
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. Every project includes a support window after launch, and we offer ongoing maintenance retainers if you want us on call.'
  }
]

export const SOCIALS = [
  { icon: 'bi-linkedin', href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: 'bi-instagram', href: 'https://instagram.com', label: 'Instagram' },
  { icon: 'bi-facebook', href: 'https://facebook.com', label: 'Facebook' },
  { icon: 'bi-twitter-x', href: 'https://twitter.com', label: 'Twitter' }
]

export const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' }
]
