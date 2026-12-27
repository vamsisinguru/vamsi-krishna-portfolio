// All the text on your website lives here. To change wording, edit this file.

export const fullName = "Vamsi Krishna Singuru";
export const email = "vamsisinguru40@gmail.com";
export const phone = "+917702208537";
export const phoneText = "+91 77022 08537";
export const whatsapp = `https://wa.me/${phone.slice(1)}`;
export const linkedin = "https://linkedin.com/in/vamsisinguru";
export const github = "https://github.com/vamsisinguru";
export const resume = "/Vamsi-Krishna-Resume.pdf";

// The links at the top of the page. Each id matches a section.
export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "play", label: "Play" },
  { id: "contact", label: "Contact" }
];

export const projects = [
  {
    number: "01",
    name: "Jay Cars",
    type: "Car rental platform",
    summary: "A car rental website where customers explore vehicles, rental prices and booking details.",
    flow: ["Browse vehicles", "Compare prices", "Enquire & book"],
    built: [
      "Developed a responsive car rental platform for customers to explore available vehicles.",
      "Added vehicle listings with rental prices and booking-related information.",
      "Displayed multiple vehicle categories: Dzire, Ertiga, Innova and Tempo Traveller.",
      "Designed a clean interface for easy navigation on desktop and mobile.",
      "Added SEO metadata, a sitemap and robots.txt, and deployed it on Vercel."
    ],
    highlights: [
      { value: "4", label: "vehicle types" },
      { value: "Live", label: "on Vercel" },
      { value: "SEO", label: "ready" }
    ],
    stack: ["HTML", "CSS", "JavaScript", "SEO", "Vercel"],
    live: "https://jay-cars.vercel.app/",
    github: "",
    visual: "car"
  },
  {
    number: "02",
    name: "CeremonyGuard",
    type: "Data integrity & security · Hackathon project",
    summary: "Catches duplicate submissions and data conflicts, so only one valid record is ever kept.",
    flow: ["Record arrives", "Backend validates", "Duplicate or conflict flagged", "Clean data kept"],
    built: [
      "Developed a security-focused application that identifies duplicate records and potential data conflicts.",
      "Implemented backend validation and data-processing workflows with Python and FastAPI.",
      "Used SHA-256 fingerprints to tell a harmless retry (duplicate) from changed data (conflict).",
      "Added recovery for incomplete sessions and HMAC-SHA256 verification of the final result.",
      "Designed an interface that makes verification easier, including a timeline and a \"Why rejected?\" explanation."
    ],
    highlights: [
      { value: "46", label: "Pytest tests passing" },
      { value: "SHA-256", label: "fingerprinting" },
      { value: "1", label: "valid entry per participant" }
    ],
    stack: ["Python", "FastAPI", "Pytest", "React", "SQLite"],
    live: "",
    github: "https://github.com/vamsisinguru/ceremonyguard",
    visual: "guard"
  },
  {
    number: "03",
    name: "AI Emergency Corridor",
    type: "Emergency route assistance",
    summary: "A web platform that helps people reach emergency route information quickly.",
    flow: ["Open the platform", "See the destination", "Check the route", "Act fast"],
    built: [
      "Built a web-based emergency route assistance platform.",
      "Developed a React / Next.js frontend with a FastAPI backend.",
      "Integrated emergency destination information, including City Hospital.",
      "Used Matrix for traffic analysis of ambulance location and road conditions.",
      "Kept the interface simple and accessible for urgent situations."
    ],
    highlights: [
      { value: "Next.js", label: "frontend" },
      { value: "FastAPI", label: "backend" },
      { value: "City Hospital", label: "destination info" }
    ],
    stack: ["React", "Next.js", "FastAPI", "Python", "AI", "Traffic analysis"],
    live: "",
    github: "",
    visual: "route"
  }
];

export const pythonWork = [
  { title: "Backend development", text: "Server-side logic and data validation with Python and FastAPI." },
  { title: "REST APIs", text: "Endpoints that connect the frontend to the data." },
  { title: "Full stack web apps", text: "Python backends with React.js, HTML, CSS and JavaScript frontends." },
  { title: "AI & machine learning", text: "Applying them to real problems, such as emergency routing." }
];

export const skills = [
  { title: "Programming", items: ["Python", "JavaScript", "SQL"] },
  { title: "Backend & APIs", items: ["FastAPI", "REST APIs"] },
  { title: "Frontend", items: ["React.js", "HTML", "CSS"] },
  { title: "Data & Tools", items: ["PostgreSQL", "Git", "GitHub", "Machine Learning"] }
];

export const experience = [
  {
    date: "FEB 2026 — APR 2026",
    role: "Data Analyst Intern",
    place: "BIST Technologies",
    text: "Analyzed and cleaned 5K+ data records using Excel and SQL; created reports and dashboards for tracking, and identified trends to support business insights.",
    stack: ["Excel", "SQL", "Dashboards"]
  },
  {
    date: "DEC 2025 — MAR 2026",
    role: "Data Analyst Intern",
    place: "Slash Mark",
    text: "Performed data analysis using Python, Excel and SQL; developed interactive dashboards to track KPIs and business performance, and prepared visualizations and reports.",
    stack: ["Python", "Excel", "SQL"]
  },
  {
    date: "2026",
    role: "Python Full Stack Development",
    place: "Codegnan Institute",
    text: "Completed Python Full Stack Development training.",
    stack: []
  }
];
