// Product URLs are editable.
// Only add a URL and claim public availability after verifying deployment.

export const products = [
  {
    id: "lernesis",
    name: "LERNESIS",
    kind: "School Management & Academic Intelligence SaaS",

    summary:
      "A comprehensive, multi-tenant school management platform designed for Kenyan educational institutions. Built around CBC workflows, Lernesis brings together academic administration, examination management, school finance, analytics, SMS communication and student services in one connected ecosystem.",

    audience:
      "Primary and secondary schools, school administrators, teachers and educational institutions in Kenya",

    capabilities: [
      "Multi-tenant school management",
      "School registration and institutional administration",
      "Role-based dashboards and access control",
      "CBC-aligned academic assessment",
      "Student, class and subject management",
      "Examination and results management",
      "Academic performance reporting",
      "School fee structures and financial management",
      "Student fee accounts and payment tracking",
      "SMS result notifications and fee reminders",
      "School-wide analytics and performance insights",
      "Student self-service portal",
      "Centralized Super Admin management",
      "Institution-specific feature access and subscription management",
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

    status: "Active development", // EDITABLE
    url: null, // EDITABLE: set to verified live URL

    image: "/projects/lernesis/lernesis-landing-page.png",
    imageAlt:
      "Lernesis school management platform showcasing its digital education management experience",

    accent: "emerald",
  },

  {
    id: "hostelix",
    name: "HOSTELIX",
    kind: "Hostel Management & Student Marketplace SaaS",

    summary:
      "An integrated digital ecosystem connecting hostel operators with university students. Hostelix combines hostel administration, accommodation discovery, tenant and rent management, payment processing and a student-oriented marketplace.",

    audience:
      "Hostel owners, landlords, caretakers, university students, marketplace agents and collection agents",

    capabilities: [
      "Hostel and property management",
      "Room availability and occupancy management",
      "Tenant registration and management",
      "Rent tracking and payment records",
      "Integrated payment processing",
      "Landlord and caretaker dashboards",
      "Student accommodation discovery",
      "Hostel search and comparison",
      "Room pricing and deposit management",
      "Institution-aware accommodation discovery",
      "Student-oriented product marketplace",
      "Marketplace product and order management",
      "Market agent operations",
      "Collection agent verification workflows",
      "QR code and manual collection verification",
      "Order status progression and tracking",
      "SMS notifications and payment reminders",
      "Hostel subscription and access management",
    ],

    technologies: [
      "React",
      "Vite",
      "Java",
      "Spring Boot",
      "MySQL",
      "Docker",
      "REST APIs",
      "PayHero Integration",
      "SMS Integration",
    ],

    status: "Active development", // EDITABLE
    url: null, // EDITABLE: set to verified live URL

    image: "/projects/hostelix/hostelix-landing-page.png",
    imageAlt:
      "Hostelix digital platform for student accommodation discovery and hostel management",

    accent: "lime",
  },
];
