/**
 * PROJECT DATA
 * ------------------------------------------------------------------
 * Add new projects by appending an object to this array.
 *
 * Lernesis and Hostelix are flagship products developed under
 * Carloz Digital Solutions.
 *
 * Project image paths intentionally remain unchanged.
 * Only publish URLs, repositories, metrics and claims that have
 * been verified.
 */
export const projectCategories = [
  "All",
  "SaaS Platforms",
  "Web Applications",
  "Mobile Applications",
  "AI Solutions",
  "Business Systems",
  "Infrastructure",
];

export const projects = [
  {
    id: "p-lernesis",
    slug: "lernesis-school-management",
    title: "Lernesis",
    subtitle: "School Management & Academic Intelligence Platform",
    category: "SaaS Platforms",

    shortDescription:
      "A comprehensive school management SaaS built for Kenyan institutions, bringing academic administration, CBC assessment, financial operations, analytics and student services into one connected platform.",

    fullDescription:
      "Lernesis is a school management platform developed under Carloz Digital Solutions to simplify how educational institutions manage their daily operations. Designed around the Kenyan Competency-Based Curriculum (CBC), it connects school administrators, headteachers, deputy headteachers, class teachers, subject teachers, finance officers and students through dedicated role-based workspaces. The platform brings together student and class administration, academic assessment, examination results, financial management, institutional analytics and SMS communication. Its multi-tenant architecture allows multiple schools to operate independently while maintaining institution-specific data boundaries.",

    thumbnail: "/projects/lernesis/lernesis-landing-page.png",
    heroImage: "/projects/lernesis/lernesis-landing-page.png",

    gallery: [
      {
        url: "/projects/lernesis/lernesis-register-school.png",
        alt: "Lernesis school registration and institution onboarding interface",
      },
      {
        url: "/projects/lernesis/lernesis-multi-role-page.png",
        alt: "Role-based login interface for school administrators, teachers and students",
      },
      {
        url: "/projects/lernesis/lernesis-admin-dashboard.png",
        alt: "School administrator dashboard for managing institutional operations",
      },
      {
        url: "/projects/lernesis/lernesis-finance-dashboard.png",
        alt: "Finance officer dashboard for managing school financial operations",
      },
      {
        url: "/projects/lernesis/lernesis-subject-teacher-dashboard.png",
        alt: "Subject teacher dashboard for academic and classroom activities",
      },
    ],

    technologies: [
      "React",
      "Vite",
      "Java",
      "Spring Boot",
      "MySQL",
      "Redis",
      "Docker",
      "NGINX",
    ],

    features: [
      "Multi-tenant school management",
      "Institution registration and administration",
      "Role-based dashboards and access control",
      "CBC-aligned assessment and examination management",
      "Student, class and subject administration",
      "Academic results processing and reporting",
      "Finance management and fee tracking",
      "SMS notifications for examination results and fee reminders",
      "Institution-wide analytics and performance insights",
      "Student self-service portal",
      "Centralized school management by Super Admin",
      "School-specific subscription and feature access management",
    ],

    challenges: [
      "Supporting multiple schools within one platform while maintaining strict separation of institutional data.",
      "Representing Kenyan CBC assessment structures and grading requirements within practical academic workflows.",
      "Coordinating academic, financial and communication operations across different school personnel.",
      "Maintaining consistent authorization across multiple user roles and institution-specific permissions.",
      "Managing examination result publication and SMS distribution independently so communication limitations do not interrupt academic operations.",
      "Building a responsive experience that remains practical for everyday school operations.",
    ],

    solutions: [
      "Implemented a multi-tenant application structure with institution-scoped operations and authorization.",
      "Structured academic workflows around CBC assessment categories, examination types, marks management and performance reporting.",
      "Developed dedicated role-based dashboards for administrators, school leadership, teachers, finance officers and students.",
      "Integrated school financial workflows for fee structures, student accounts, payment records and outstanding balances.",
      "Implemented an SMS token wallet model that allows centralized allocation and controlled school-level consumption.",
      "Integrated Redis caching into the backend request-processing workflow to improve repeated authentication-related operations.",
      "Containerized the application infrastructure to support consistent deployment and service management.",
    ],

    outcomes: [
      "A unified platform for managing academic and administrative school operations.",
      "Dedicated workspaces that align with the responsibilities of different school personnel.",
      "Integrated academic and financial workflows instead of relying on disconnected administrative tools.",
      "Centralized examination result management and parent communication.",
      "Institution-level analytics that support school management and performance monitoring.",
      "A foundation for scalable school onboarding and centralized SaaS administration.",
    ],

    objectives: [
      "Digitize everyday school administration.",
      "Simplify CBC assessment, examination and academic reporting.",
      "Give teachers and school administrators tools aligned with their responsibilities.",
      "Improve financial visibility and fee management.",
      "Make student information and academic services more accessible.",
      "Provide school leadership with actionable institutional insights.",
      "Build a scalable school-management SaaS for educational institutions in Kenya.",
    ],

    approach:
      "Development focused on the actual operational needs of schools. Academic, financial, administrative and communication domains were modelled separately while remaining connected through a shared institutional platform. A React-based frontend provides role-specific experiences, while the Spring Boot backend handles business logic, authorization and institutional data operations. MySQL provides persistent storage, Redis supports caching, and Docker-based infrastructure supports deployment.",

    architectureNotes:
      "React and Vite frontend communicating with a Java Spring Boot backend. MySQL provides persistent relational storage, Redis supports backend caching, and Docker with NGINX supports application deployment and reverse-proxy infrastructure. The architecture incorporates multi-tenant data isolation, role-based authorization and institution-specific feature access.",

    projectUrl: null, // EDITABLE
    repositoryUrl: null, // EDITABLE

    status: "Active development",
    featured: true,
    year: "2024",

    screenshots: [],

    tags: [
      "EdTech",
      "School Management",
      "CBC",
      "SaaS",
      "Multi-tenant",
      "Education",
      "Analytics",
    ],
  },

  {
    id: "p-hostelix",
    slug: "hostelix-hostel-marketplace",
    title: "Hostelix",
    subtitle: "Hostel Management & Student Commerce Platform",
    category: "SaaS Platforms",

    shortDescription:
      "An integrated hostel management and student marketplace platform connecting accommodation providers with university students while simplifying hostel operations, payments and student-oriented commerce.",

    fullDescription:
      "Hostelix is a digital platform developed under Carloz Digital Solutions to connect hostel operators and university students through accommodation management and a student-oriented marketplace. It provides landlords and caretakers with tools for managing hostels, rooms, tenants, rent payments and operational activities. Students can discover accommodation and access marketplace products relevant to their university environment. The platform also incorporates payment processing, SMS communication and collection workflows, creating a connected ecosystem for accommodation providers, students and marketplace participants.",

    thumbnail: "/projects/hostelix/hostelix-landing-page.png",
    heroImage: "/projects/hostelix/hostelix-landing-page.png",

    gallery: [
      {
        url: "/projects/hostelix/hostelix-login-page.png",
        alt: "Hostelix authentication interface",
      },
      {
        url: "/projects/hostelix/hostelix-hostels-page.png",
        alt: "Hostelix hostel discovery and accommodation listing interface",
      },
      {
        url: "/projects/hostelix/hostelix-marketplace-page.png",
        alt: "Hostelix student marketplace for discovering products",
      },
    ],

    technologies: [
      "React",
      "Vite",
      "Java",
      "Spring Boot",
      "MySQL",
      "Docker",
      "REST APIs",
      "Payment Integration",
      "SMS Integration",
    ],

    features: [
      "Hostel and property management",
      "Room and occupancy management",
      "Tenant registration and management",
      "Rent tracking and payment records",
      "Payment integration through PayHero",
      "Landlord and caretaker dashboards",
      "Student accommodation discovery",
      "Hostel search and comparison",
      "Accommodation pricing and deposit management",
      "Student-oriented product marketplace",
      "Marketplace product and order management",
      "Market agent workflows",
      "Collection agent verification workflows",
      "QR code and manual collection verification",
      "SMS notifications and payment reminders",
      "Hostel-specific subscription and access management",
      "Institution-aware accommodation discovery",
    ],

    challenges: [
      "Bringing hostel operational management and student accommodation discovery together without making either experience unnecessarily complicated.",
      "Supporting different user responsibilities across landlords, caretakers, students, market agents and collection agents.",
      "Managing room occupancy and tenant records while preserving historical payment information.",
      "Handling payments and subscription arrangements with different hostel-specific payment configurations.",
      "Supporting marketplace operations without requiring agents to repeatedly enter location and institution information that can be derived from existing business records.",
      "Coordinating product collection verification and order status progression.",
      "Ensuring suspended or restricted hostels cannot continue performing protected financial and communication operations.",
    ],

    solutions: [
      "Developed role-specific dashboards and workflows for hostel operators, students and marketplace participants.",
      "Connected hostel, room and tenant management with rent tracking and payment history.",
      "Integrated PayHero payment processing using configurable hostel-specific payment channel information.",
      "Designed accommodation discovery around hostel listings, room availability, pricing and nearby institutions.",
      "Connected marketplace operations to the relevant business location and institution context instead of requiring unnecessary repeated location entry.",
      "Implemented collection verification workflows using QR codes and manual verification codes.",
      "Structured order progression around collection agent verification and subsequent status updates.",
      "Introduced hostel access restrictions to protect operations when a hostel is suspended.",
      "Integrated SMS and payment-related workflows to support communication between hostel operators and tenants.",
    ],

    outcomes: [
      "A connected platform for hostel operations and student accommodation discovery.",
      "Centralized hostel, room, tenant and payment management.",
      "A student marketplace integrated into the wider accommodation ecosystem.",
      "Structured payment and collection workflows for operational accountability.",
      "Role-specific interfaces that separate responsibilities across platform participants.",
      "A foundation for connecting accommodation providers with university communities.",
    ],

    objectives: [
      "Simplify hostel administration and accommodation management.",
      "Help university students discover suitable accommodation.",
      "Improve visibility into room availability, rent and tenant records.",
      "Make hostel payment workflows more organized and traceable.",
      "Provide students with access to a university-oriented marketplace.",
      "Support accountable product collection and order fulfillment.",
      "Build a connected digital ecosystem for student accommodation and commerce.",
    ],

    approach:
      "Hostelix was designed around two connected user journeys: hostel operators managing accommodation businesses and students discovering accommodation and marketplace products. The platform separates these operational domains into dedicated modules while connecting them through shared business, payment and institutional data. Role-specific dashboards support the different participants, while integrated payment, notification and collection workflows connect activities across the platform.",

    architectureNotes:
      "React and Vite frontend integrated with a Java Spring Boot backend and MySQL relational database. Backend services handle hostel operations, tenant records, marketplace workflows, payment processing and authorization. Docker supports containerized application deployment, while external payment and SMS services provide financial and communication integrations.",

    projectUrl: null, // EDITABLE
    repositoryUrl: null, // EDITABLE

    status: "Active development",
    featured: true,
    year: "2024",

    screenshots: [],

    tags: [
      "SaaS",
      "Hostel Management",
      "Marketplace",
      "PropTech",
      "Student Services",
      "FinTech Integration",
      "E-commerce",
    ],
  },
];
