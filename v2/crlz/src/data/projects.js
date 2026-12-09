/**
 * PROJECT DATA
 * ------------------------------------------------------------------
 * To add a project, append an object to this array. No UI component
 * needs to be edited. All content below for Lernesis and Hostelix is
 * SAMPLE/DEMONSTRATION content — replace with verified facts before
 * publishing. Do not present unverified metrics as real.
 * Project images are served from this version's public/projects directory.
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
    subtitle: "School Management System SaaS",
    category: "SaaS Platforms",
    shortDescription:
      "A multi-tenant school management platform unifying academic administration, finance, analytics and student portals.",
    fullDescription:
      "Lernesis is an independent SaaS product developed under Carloz Digital Solutions. It provides educational institutions with a single system for academic administration, finance, results management, student portals and institution-wide communication. (SAMPLE case study content.)",
    thumbnail: "/projects/lernesis-card.jpg",
    heroImage: "/projects/lernesis-hero.jpg",
    gallery: [
      {
        url: "/projects/lernesis-books.jpg",
        alt: "Books and study materials representing academic records",
      },
      {
        url: "/projects/lernesis-team.jpg",
        alt: "Team reviewing analytics on a table",
      },
    ],
    technologies: ["React", "Spring Boot", "MySQL", "Redis", "Docker"],
    features: [
      "Multi-tenant institutions",
      "Role-based portals",
      "Results management",
      "Finance module",
      "Analytics dashboards",
      "Institution communication",
    ],
    challenges: [
      "SAMPLE: Data isolation across multiple institutions",
      "SAMPLE: Complex academic and financial workflows",
    ],
    solutions: [
      "SAMPLE: Tenant-scoped data model with strict access boundaries",
      "SAMPLE: Modular service architecture for independent domains",
    ],
    outcomes: [
      "SAMPLE: Unified administration across academic and financial operations",
    ],
    objectives: [
      "Consolidate fragmented school operations",
      "Give students and staff self-service portals",
      "Provide leadership with reliable analytics",
    ],
    approach:
      "Modelled institution domains first, then built modular services with clear tenant boundaries and an accessible React frontend.",
    architectureNotes:
      "Multi-tenant data scoping, modular Spring Boot services, caching with Redis, containerised deployment.",
    projectUrl: null, // EDITABLE
    repositoryUrl: null, // EDITABLE
    status: "In development",
    featured: true,
    year: "2024",
    screenshots: [],
    tags: ["SaaS", "Education", "Multi-tenant"],
  },
  {
    id: "p-hostelix",
    slug: "hostelix-hostel-marketplace",
    title: "Hostelix",
    subtitle: "Hostel Management & Student Marketplace",
    category: "Business Systems",
    shortDescription:
      "A platform connecting hostel operators and university students through accommodation discovery and operational tooling.",
    fullDescription:
      "Hostelix is an independent product developed under Carloz Digital Solutions. It brings hostel operations and student accommodation discovery together, connecting operators with university students. (SAMPLE case study content.)",
    thumbnail: "/projects/hostelix-card.jpg",
    heroImage: "/projects/hostelix-hero.jpg",
    gallery: [
      {
        url: "/projects/hostelix-room.jpg",
        alt: "Bright student room interior",
      },
    ],
    technologies: ["React", "Node.js", "MongoDB", "Docker"],
    features: [
      "Accommodation discovery",
      "Booking workflows",
      "Operator dashboards",
      "Student marketplace",
    ],
    challenges: ["SAMPLE: Matching supply and demand across campuses"],
    solutions: [
      "SAMPLE: Search and listing architecture with operator tooling",
    ],
    outcomes: ["SAMPLE: Single place for students to discover accommodation"],
    objectives: [
      "Simplify hostel operations",
      "Help students discover accommodation",
      "Enable student-oriented commerce",
    ],
    approach:
      "Started from operator and student journeys, then built a shared listing and operations foundation.",
    architectureNotes:
      "Listing search with MongoDB, Node.js API services, containerised deployment.",
    projectUrl: null, // EDITABLE
    repositoryUrl: null, // EDITABLE
    status: "In development",
    featured: true,
    year: "2024",
    screenshots: [],
    tags: ["Marketplace", "Operations", "Students"],
  },
];
