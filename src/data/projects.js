/**
 * Portfolio Projects Data
 * 
 * To add a new project, simply add a new object to the end of the `projects` array.
 * Each project object must follow this structure:
 * 
 * {
 *   id: number | string,          // Unique identifier
 *   title: string,                // Project name
 *   description: string,          // Short description for the card (max 100-120 chars)
 *   image: string,                // URL or local path to project preview image
 *   technologies: string[],       // Core technologies displayed as badges on the card
 *   githubLink: string,           // Link to the GitHub repository
 *   liveLink: string,             // Link to the live deployed project
 *   featured: boolean,            // true to showcase at the top in "Featured Projects"
 *   details: {                    // Object containing details shown in the modal
 *     overview: string,           // In-depth description of what the project does
 *     features: string[],         // List of key features/functionalities
 *     challenges: string,         // Rationale behind tech stack, challenges faced & solutions
 *     extendedTech: string[]      // Full list of tools/libraries used
 *   }
 * }
 */

export const projects = [
  {
    id: 1,
    title: "Employee Management System",
    description: "A comprehensive React admin dashboard for tracking employee tasks, managing role permissions, and viewing company metrics.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
    technologies: ["React.js", "Vite", "Tailwind CSS", "Context API"],
    githubLink: "https://github.com/ayushpandey004/Employee-Management-System",
    liveLink: "https://employee-management-system-nine-green.vercel.app/",
    featured: true,
    details: {
      overview: "This Employee Management System is a production-ready administrative tool designed to modernize internal HR processes. It provides dual dashboard interfaces—one tailored specifically for managers/administrators to delegate tasks and track metrics, and another for employees to check tasks and log progress. Designed with responsive grids and high-fidelity UI components, it delivers seamless user workflows.",
      features: [
        "Role-Based Dashboards: Dynamic interfaces and controls for Admin vs. Employee roles.",
        "Task Management: Assign, edit, track, and complete task cards in real-time.",
        "Performance Metrics: Interactive charts detailing task completion speed and active work ratios.",
        "Persistent State: Utilizes client-side caching to maintain dashboard state across reloads."
      ],
      challenges: "Developing a single-page dashboard with role separation required secure state routing. I resolved this by designing a Custom Auth Context that intercept page actions based on employee roles. Additionally, syncing real-time task updates between panels without a database required robust client-side state handling. A unified state provider handles all updates dynamically, maintaining smooth 60fps renders.",
      extendedTech: ["React 19", "Vite", "Tailwind CSS", "Context API", "Lucide Icons", "Local Storage"]
    }
  },
  {
    id: 2,
    title: "Classic Snake Game",
    description: "A retro arcade classic reimagined with modern styling, fluid game loops, customizable themes, and responsiveness.",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
    technologies: ["React.js", "CSS Grid", "Framer Motion", "Web Audio API"],
    githubLink: "https://github.com/ayushpandey004/Snake-Game",
    liveLink: "https://snake-game-puce-eight.vercel.app/",
    featured: true,
    details: {
      overview: "A highly-responsive snake game built entirely in React. It transforms the classic 2D retro experience with visual design systems, vibrant neon colors, dynamic audio feedback, and modern keyboard controls. It also includes mobile-friendly touch swipe controls, allowing the retro classic to be played anywhere.",
      features: [
        "Fluid Game Loops: Uses requestAnimationFrame animation bindings for stutter-free movements.",
        "Theme Customizer: Instantly toggle between Retro Green, Neon Blue, and Cyberpunk Purple.",
        "Speed & Difficulty Levels: Adjust speed settings to dynamically scale point multipliers.",
        "Local Leaderboard: Persists high scores and player stats locally."
      ],
      challenges: "React's state updates can sometimes experience lag during high-frequency interval events. Binding snake coordinate updates directly to standard component state resulted in occasional input latency. To solve this, I decoupled the movement engine by utilizing React useRefs to keep track of snake vectors and grid grids directly, invoking state updates only when rendering scoreboard points or when a game-over state is reached.",
      extendedTech: ["React 19", "Framer Motion", "CSS Grid", "Web Audio API", "LocalStorage", "Lucide Icons"]
    }
  },
  {
  id: 3,
  title: "Figma Design to React Website",
  description: "A pixel-perfect React implementation of a modern Figma landing page with responsive layouts, reusable components, and clean UI design.",
  image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  technologies: ["React.js", "Vite", "CSS3", "Responsive Design"],
  githubLink: "https://github.com/ayushpandey004/figma-project",
  liveLink: "https://figma-project-seven-nu.vercel.app/",
  featured: true,
  details: {
    overview: "This project is a front-end implementation of a professionally designed Figma landing page. The website was developed using React and Vite with a strong focus on matching the original design, maintaining responsiveness across devices, and creating reusable UI components. The project demonstrates modern front-end development practices and attention to design details such as typography, spacing, layout structure, and visual hierarchy.",
    
    features: [
      "Pixel-Perfect Design: Closely matches the provided Figma design specifications.",
      "Responsive Layout: Optimized for desktop, tablet, and mobile devices.",
      "Reusable Components: Built using modular React components for maintainability.",
      "Modern UI Sections: Includes Hero, About, Services, Testimonials, Newsletter, and Footer sections.",
      "Clean Styling: Consistent typography, spacing, colors, and visual elements throughout the website."
    ],

    challenges: "The biggest challenge was translating a detailed Figma design into a fully responsive React application while preserving the visual accuracy of the original design. Positioning decorative elements, customer avatars, custom layouts, and maintaining responsiveness across multiple screen sizes required careful use of Flexbox, CSS positioning, and component structuring. The project also involved optimizing layouts to ensure a consistent user experience on all devices.",

    extendedTech: [
      "React 19",
      "Vite",
      "CSS3",
      "Flexbox",
      "Responsive Design",
      "Component-Based Architecture",
      "Git",
      "Vercel"
    ]
  }
}
];
