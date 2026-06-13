import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "1",
    slug: "flutter-ecommerce-app",
    title: "Flutter E-Commerce App",
    description:
      "A cross-platform shopping app with product browsing, cart, and secure checkout flow.",
    overview:
      "Built a full-featured e-commerce mobile application using Flutter and Firebase. The app delivers a smooth shopping experience with real-time inventory updates, user authentication, and an intuitive checkout process. Focus was placed on responsive UI across devices, clean state management with GetX, and scalable architecture for future feature expansion.",
    role: "Flutter Developer",
    year: "2024",
    tags: ["Flutter", "Dart", "Firebase", "GetX", "REST APIs"],
    features: [
      "Product catalog with search and category filters",
      "Shopping cart with persistent local storage",
      "Firebase Authentication and Firestore integration",
      "Order history and profile management",
      "Responsive UI for multiple screen sizes",
    ],
    images: [
      {
        src: "/projects/flutter-ecommerce-app/1.png",
        alt: "E-commerce app home screen",
      },
      {
        src: "/projects/flutter-ecommerce-app/2.png",
        alt: "Product details screen",
      },
      {
        src: "/projects/flutter-ecommerce-app/3.png",
        alt: "Shopping cart screen",
      },
    ],
    github: "https://github.com",
  },
  {
    id: "2",
    slug: "task-management-app",
    title: "Task Management App",
    description:
      "A collaborative task manager for organizing projects, assigning work, and tracking progress.",
    overview:
      "Developed a productivity app that helps users manage tasks with boards, priorities, and due dates. The project emphasizes clean UX, offline-first data handling, and real-time sync when connectivity is available. Provider was used for state management with a modular folder structure for maintainability.",
    role: "Full Stack Developer",
    year: "2024",
    tags: ["Flutter", "Provider", "Firebase", "Dart"],
    features: [
      "Kanban-style task boards with drag-and-drop",
      "Task priorities, labels, and due date reminders",
      "Team collaboration with shared project workspaces",
      "Dark mode and customizable themes",
      "Push notifications for task updates",
    ],
    images: [
      {
        src: "/projects/task-management-app/1.png",
        alt: "Task board overview",
      },
      {
        src: "/projects/task-management-app/2.png",
        alt: "Task detail view",
      },
      {
        src: "/projects/task-management-app/3.png",
        alt: "Project analytics dashboard",
      },
    ],
    github: "https://github.com",
  },
  {
    id: "3",
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    description:
      "A responsive weather app with location search, forecasts, and clean data visualizations.",
    overview:
      "Created a weather application that fetches live data from a public weather API and presents it through a polished, animated interface. The app supports location-based forecasts, 7-day outlooks, and dynamic backgrounds that reflect current conditions. Built with performance in mind using efficient API calls and cached responses.",
    role: "Flutter Developer",
    year: "2023",
    tags: ["Flutter", "REST API", "Dio", "Provider"],
    features: [
      "Current weather with hourly breakdown",
      "7-day forecast with temperature trends",
      "Location search and saved favorites",
      "Animated weather condition icons",
      "Pull-to-refresh and offline error handling",
    ],
    images: [
      {
        src: "/projects/weather-dashboard/1.png",
        alt: "Weather dashboard home",
      },
      {
        src: "/projects/weather-dashboard/2.png",
        alt: "Weekly forecast view",
      },
      {
        src: "/projects/weather-dashboard/3.png",
        alt: "Location search screen",
      },
    ],
    github: "https://github.com",
  },
];
