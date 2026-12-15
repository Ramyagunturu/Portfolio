export const projectFilters = [
  { id: 'all', label: 'All Projects' },
  { id: 'personal', label: 'Personal Projects' },
  { id: 'workplace', label: 'Workplace Projects' },
  { id: 'academic', label: 'Academic Projects' },
];

export const projectsList = [
  {
    id: 'festify-ai-event-planner',
    title: 'Festify – AI-Powered Event Planner & Marketplace',
    subtitle: 'Full-Stack Event Ecosystem with OpenAI Recommendation Engine, Vendor Marketplace & MongoDB',
    category: 'Full-Stack & AI',
    type: 'Personal Project',
    filterType: 'personal',
    company: 'Personal Project',
    status: 'Completed / Active',
    isInternal: false,
    isFlagship: true,
    image: '/images/Marketplace.jpg',
    tags: ['Next.js 16', 'React 19', 'OpenAI API', 'MongoDB', 'Tailwind CSS', 'Framer Motion', 'Lenis'],
    description: 'Engineered an end-to-end event planning platform combining AI-driven budget and timeline generation with a curated vendor marketplace. Integrated OpenAI for custom recommendations, MongoDB for persistent product & user schemas, and atomic UI architecture with smooth Lenis motion.',
    fullDetails: 'Festify is a comprehensive celebration planning web platform designed to streamline event organizing from initial concept to complete booking in minutes. Users input event parameters (event type, budget, guest count, and date), and the platform leverages the OpenAI API to generate structured schedules, cost estimations, and decor recommendations. The platform features an integrated marketplace with cart and checkout workflows, user authentication, a personalized organizer dashboard, and an AI chat assistant for real-time guidance.',
    portalsList: [
      {
        name: 'AI Event Planner',
        role: 'Automated itinerary and smart budget generator powered by OpenAI prompt pipelines, calculating category allocations and recommended vendor products.'
      },
      {
        name: 'Curated Vendor Marketplace',
        role: 'Full-featured e-commerce catalog for booking floral decor, intelligent stage lighting, audio rentals, and venue setups with dynamic search.'
      },
      {
        name: 'Interactive AI Chat Assistant',
        role: 'Contextual AI chatbot providing instant advice on event themes, vendor inquiries, and logistical coordination.'
      },
      {
        name: 'Organizer Dashboard',
        role: 'Centralized command center tracking budget progress, checklist milestones, active orders, and booked vendor services.'
      }
    ],
    keyFeatures: [
      'Intelligent Event Generation: Automated timeline, checklist, and budget distribution powered by OpenAI',
      'Curated Vendor Marketplace: Rich e-commerce browsing with product filtering, details modal, and cart management',
      'AI Assistant Chat: Real-time interactive chatbot assisting users with theme selection and logistical questions',
      'Full-Stack Architecture: Next.js API route handlers with MongoDB & Mongoose schemas for data persistence',
      'Fluid Modern UI/UX: Atomic design structure with smooth Lenis scrolling, Coverflow carousels, and responsive dark-mode styling'
    ],
    architecture: [
      {
        step: 'AI Prompt Engineering & Plan Pipeline',
        details: 'Constructed asynchronous API route handlers calling OpenAI models with structured JSON schemas to generate budget distributions and schedules.'
      },
      {
        step: 'Marketplace & Cart State Management',
        details: 'Engineered reactive cart context and MongoDB product schemas handling rental quantities, price calculations, and category filters.'
      },
      {
        step: 'Authentication & Session Control',
        details: 'Implemented secure credential authentication and personalized dashboard views displaying active event milestones.'
      },
      {
        step: 'High-Performance Motion Layer',
        details: 'Integrated Lenis smooth scrolling with Framer Motion sticky section stacks for an immersive, buttery-smooth browsing experience.'
      }
    ],
    engineeringDecisions: [
      {
        title: 'Next.js App Router for Unified Full-Stack Workflows',
        desc: 'Leveraged Next.js App Router server components and API route handlers to co-locate front-end interactive views with backend MongoDB endpoints.'
      },
      {
        title: 'Structured Prompt Schema Design',
        desc: 'Implemented strict JSON prompt validation to ensure OpenAI returns predictable, type-safe budget categories and item suggestions ready for UI consumption.'
      },
      {
        title: 'Atomic Component Architecture',
        desc: 'Structured atoms, molecules, and organisms for high modularity, enabling seamless reusability between marketplace cards, planner steps, and dashboard metrics.'
      }
    ]
  },
  {
    id: 'narayana-schools-website',
    title: 'Narayana Schools – Official Web Platform',
    subtitle: 'Responsive Front-End Engineering, Student Inquiry Workflows & Modular React/Next.js UI',
    category: 'Enterprise Front-End',
    type: 'Workplace Project',
    filterType: 'workplace',
    company: 'Narayana Schools',
    status: 'Production',
    isInternal: true,
    isFlagship: true,
    image: '/images/workplace.jpg',
    tags: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'REST APIs', 'Responsive UI'],
    description: 'Developed and maintained responsive front-end pages and modular UI components for the Narayana Schools web platform, integrating validated student admission and inquiry forms with REST APIs across desktop and mobile.',
    fullDetails: 'Worked for 6 months as a Front-End Developer on the Narayana Schools web platform, building and refining high-traffic student and parent-facing pages. Implemented reusable React.js and Next.js UI components, integrated admission and contact inquiry workflows with backend REST APIs and client-side validation, and ensured consistent cross-browser responsiveness across mobile, tablet, and desktop screens.',
    keyFeatures: [
      'Responsive Multi-Device Pages: Mobile-first layouts across smartphones, tablets, and desktops',
      'Admission & Inquiry Forms: Client-side validation with REST API integration and instant feedback',
      'Modular React Components: Reusable UI blocks ensuring visual consistency across sections',
      'Performance & Cross-Browser QA: Clean ES6+ logic and layout stability across browsers'
    ],
    architecture: [
      {
        step: 'Component-Driven Page Assembly',
        details: 'Structured school landing sections, informational blocks, and interactive UI elements into modular React.js / Next.js components.'
      },
      {
        step: 'Admission Inquiry & Validation Layer',
        details: 'Connected parent and student inquiry forms to backend REST APIs with field-level regex validation and clear async error/success states.'
      },
      {
        step: 'Responsive Grid & Viewport Tuning',
        details: 'Applied CSS Flexbox, Grid, and responsive breakpoints to maintain clean typography, spacing, and fast rendering on mobile devices.'
      }
    ],
    engineeringDecisions: [
      {
        title: 'Reusable Section & Form Architecture',
        desc: 'Extracting shared form controls, cards, and layout wrappers reduced duplicate markup and simplified updates across multiple school web pages.'
      },
      {
        title: 'Client-Side Validation Before API Dispatch',
        desc: 'Validating contact numbers, emails, and required fields upfront prevented malformed submissions and gave immediate guidance to parents and students.'
      }
    ]
  },
  {
    id: 'narayana-react-modernization',
    title: 'Narayana Group Web Portals – Legacy PHP to React Migration',
    subtitle: 'Enterprise Front-End Modernization across 4 Production Platforms with REST API Integrations',
    category: 'Enterprise Front-End',
    type: 'Workplace Project',
    filterType: 'workplace',
    company: 'Narayana Group / GTET',
    status: 'In Staging',
    isInternal: true,
    isFlagship: true,
    image: '/images/workplace.jpg',
    tags: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'REST APIs', 'PHP Modernization'],
    description: 'Re-architected 4 mission-critical educational platforms from legacy PHP monoliths into responsive React.js single-page applications. Integrated dynamic REST APIs for real-time contact and student inquiry forms with client-side validation.',
    fullDetails: 'Led the front-end modernization of multiple prominent educational web platforms belonging to the Narayana Educational Group. Transitioned legacy monolithic PHP server-rendered pages into modular, component-driven React.js applications. For Aarambh and Guru Narayana Group, implemented dynamic contact and inquiry forms integrated directly with backend REST APIs, complete with client-side validation, error handling, and asynchronous feedback. Converted NSAT Score and Reward systems into responsive, fast-loading React interfaces.',
    portalsList: [
      {
        name: 'Aarambh Website',
        role: 'Modernized from PHP to React. Developed interactive student inquiry forms connected directly to backend REST APIs with input validation and instant state feedback.'
      },
      {
        name: 'NSAT Guru & Guru Narayana Group',
        role: 'Replaced legacy PHP templates with modular React components; implemented dynamic contact forms and API-driven feedback channels.'
      },
      {
        name: 'NSAT Score Portal',
        role: 'Converted student examination score retrieval to a responsive React interface, optimizing rendering speed and data display.'
      },
      {
        name: 'Reward Narayana Group',
        role: 'Transitioned reward management pages into reusable, accessible React components with clean typography and layouts.'
      }
    ],
    keyFeatures: [
      'Deconstructed monolithic PHP templates into reusable React component architecture',
      'Engineered REST API-powered contact and inquiry forms with async error handling',
      'Eliminated full-page reloads, significantly improving responsiveness and user retention',
      'Unified design tokens ensuring visual consistency across all 4 platforms'
    ],
    architecture: [
      {
        step: 'Legacy Deconstruction',
        details: 'Decoupled presentation layer from legacy PHP backend templates into standalone client-rendered React single-page applications.'
      },
      {
        step: 'API Integration Layer',
        details: 'Constructed asynchronous REST API services for form submission, error boundary catches, and live feedback states.'
      },
      {
        step: 'Validation & State Pipeline',
        details: 'Created reusable form inputs with dynamic regex validation, preventing faulty payload submissions.'
      },
      {
        step: 'Cross-Device Responsiveness',
        details: 'Engineered a unified CSS design system ensuring full adaptability across student smartphone, tablet, and desktop screens.'
      }
    ],
    engineeringDecisions: [
      {
        title: 'Why React over Legacy PHP?',
        desc: 'Legacy PHP forced full-page reloads on every form submit and navigation. React SPAs provided instant client transitions, modular component reusability, and clean separation of front-end from backend APIs.'
      },
      {
        title: 'Asynchronous Form Handling Pattern',
        desc: 'Implemented custom hooks handling input change, inline regex validation, loading spinners, and server-side error mapping without UI freezing.'
      },
      {
        title: 'Component Library Strategy',
        desc: 'Created shared atomic UI elements (buttons, inputs, notification banners) reused across all 4 portals to maintain visual coherence.'
      }
    ]
  },
  {
    id: 'narayana-liveclass',
    title: 'Narayana Coaching Centers – Live Class Platform',
    subtitle: 'Interactive Classroom Pages & Virtual Learning Interface',
    category: 'EdTech & Learning',
    type: 'Workplace Project',
    filterType: 'workplace',
    company: 'Narayana Coaching Centers / GTET',
    status: 'In Staging',
    isInternal: true,
    image: '/images/coffeehouse2.jpg',
    tags: ['React.js', 'Next.js', 'Responsive UI', 'CSS Grid/Flexbox', 'Performance'],
    description: 'Engineered responsive student-facing classroom pages and lecture viewing interfaces for the Live Class platform, delivering a distraction-free experience across mobile, tablet, and desktop.',
    fullDetails: 'Developed core student-facing pages for Narayana Coaching Centers\' Live Class digital ecosystem. Designed and implemented high-performance, distraction-free classroom interfaces that allow students to access live video lectures, view scheduled classes, and review supplementary study materials with minimal latency and high cross-device responsiveness.',
    keyFeatures: [
      'Built responsive layout pages tailored for live session interaction and lecture viewing',
      'Engineered accessible schedules and session navigation drawers for enrolled students',
      'Optimized layout rendering to minimize layout shifts during media feed initialization',
      'Designed responsive UI scaling seamlessly from smartphones to large desktop screens'
    ],
    architecture: [
      {
        step: 'Viewport Layout Grid',
        details: 'Structured responsive flex and CSS grid containers accommodating 16:9 lecture streams and simultaneous notes sidebars.'
      },
      {
        step: 'Session Navigation State',
        details: 'Constructed state managers handling upcoming classes, active lecture schedules, and recorded class archives.'
      },
      {
        step: 'Performance Tuning',
        details: 'Applied skeleton loaders and zero-layout-shift (CLS) techniques for smooth video container rendering.'
      }
    ],
    engineeringDecisions: [
      {
        title: 'Distraction-Free Student UX',
        desc: 'Engineered clean dark-mode friendly viewports minimizing clutter so students can focus on the educator and session notes.'
      },
      {
        title: 'Mobile-First Adaptation',
        desc: 'Implemented collapsible slide-over drawers for schedules and subject tabs, keeping the primary viewport maximized on smaller screens.'
      }
    ]
  },
  {
    id: 'shikshayatan-lead-nurture',
    title: 'Shikshayatan – Lead Nurture Module',
    subtitle: 'Prospective Student Lead Capture & Inquiry Workflow',
    category: 'Front-End Module',
    type: 'Workplace Project',
    filterType: 'workplace',
    company: 'Shikshayatan / GTET',
    status: 'Internal Module',
    isInternal: true,
    image: '/images/project.jpg',
    tags: ['React.js', 'Form Validation', 'State Management', 'Component Design'],
    description: 'Implemented the dedicated "Lead Nurture" module for Shikshayatan, building validated student inquiry forms and tracking workflows to streamline lead intake for admissions counselors.',
    fullDetails: 'Developed and integrated the "Lead Nurture" front-end module for the Shikshayatan educational platform. Focused specifically on building responsive intake forms and validation logic to capture student inquiries and nurture leads effectively for the admissions team.',
    keyFeatures: [
      'Implemented the dedicated Lead Nurture student inquiry forms',
      'Built client-side input validation and error feedback for student lead data',
      'Streamlined user input flow to ensure complete lead submissions',
      'Created clean, responsive UI components integrated into the Shikshayatan website'
    ],
    architecture: [
      {
        step: 'Intake Form Structure',
        details: 'Modular form components designed for high-conversion student inquiry capture.'
      },
      {
        step: 'Validation Schema',
        details: 'Client-side rules validating student contact coordinates, parent details, and course interests before submission.'
      },
      {
        step: 'CRM Ingestion Format',
        details: 'Serialized data payloads mapped into structured JSON objects ready for downstream counselor dashboards.'
      }
    ],
    engineeringDecisions: [
      {
        title: 'Friction Reduction in Lead Intake',
        desc: 'Dividing large inquiry forms into guided progressive steps reduced form abandonment and improved user completion rates.'
      },
      {
        title: 'Data Integrity Guards',
        desc: 'Strict regex and format guards on phone and email prevent invalid prospective leads from polluting downstream CRM queues.'
      }
    ]
  },
  {
    id: 'malicious-url-detection',
    title: 'Deep Learning Based Malicious URL Detection',
    subtitle: 'Automated Pattern Recognition & CNN Classification for Phishing Security',
    category: 'Deep Learning & AI',
    type: 'Academic Project',
    filterType: 'academic',
    company: 'B.Tech Capstone',
    status: 'Completed',
    isInternal: false,
    image: '/images/url.jpg',
    tags: ['Python', 'Deep Learning', 'CNNs', 'Dropout Regularization', 'Batch Normalization'],
    description: 'Designed and trained a 1D Convolutional Neural Network (CNN) to detect malicious URLs and phishing patterns directly from raw URL character representations without manual blacklist dependencies.',
    fullDetails: 'This academic project focuses on automated pattern recognition in raw URLs to detect malicious domains and phishing websites. By leveraging Convolutional Neural Networks (CNNs), the model extracts spatial string representations and domain structural features. Dropout layers and batch normalization techniques were incorporated to eliminate overfitting and improve overall model accuracy and robustness.',
    keyFeatures: [
      'CNN-based architecture for automated URL pattern recognition',
      'Dropout layers to prevent overfitting on known domain datasets',
      'Batch normalization for faster convergence and higher classification accuracy',
      'Automated feature extraction without relying on manual blacklist tables'
    ],
    architecture: [
      {
        step: 'Character Tokenization',
        details: 'Raw URL string encoding into sequential character matrices.'
      },
      {
        step: 'Spatial Feature Learning',
        details: '1D Convolutional layers extracting n-gram domain motifs.'
      },
      {
        step: 'Dropout Regularization',
        details: 'Preventing co-adaptation of hidden features for high generalization.'
      }
    ]
  },
  {
    id: 'blockchain-voting',
    title: 'Blockchain Secure Voting System',
    subtitle: 'Tamper-Proof Electronic Voting with Biometric Verification & Distributed Ledger',
    category: 'Blockchain & Security',
    type: 'Academic Project',
    filterType: 'academic',
    company: 'B.Tech Research',
    status: 'Completed',
    isInternal: false,
    image: '/images/voting.jpg',
    tags: ['Blockchain', 'Cryptography', 'SHA-256', 'Biometric Auth', 'Python'],
    description: 'Built a tamper-proof voting system integrating biometric voter authentication with distributed blockchain ledgers, cryptographically hashing ballots to prevent vote manipulation.',
    fullDetails: 'This project addresses vote tampering, duplicate polling, and counterfeit voting by combining biometric identity verification (fingerprint / face ID) with immutable blockchain ledgers. Every vote is cryptographically hashed and linked to a distributed block, ensuring end-to-end data integrity and preventing vote manipulation.',
    keyFeatures: [
      'Biometric voter authentication prior to ballot issuance',
      'Tamper-proof distributed blockchain ledger preventing alterations',
      'Prevention of counterfeit voting & duplicate voting attempts',
      'End-to-end cryptographic data integrity guarantees'
    ],
    architecture: [
      {
        step: 'Biometric Verification',
        details: 'Simulated biometric scanner confirming one-voter-one-identity.'
      },
      {
        step: 'Cryptographic Hashing',
        details: 'Ballot payloads hashed with SHA-256 generating irreversible digest.'
      },
      {
        step: 'Block Append & Consensus',
        details: 'Distributed verification linking votes to an immutable blockchain chain.'
      }
    ]
  }
];
