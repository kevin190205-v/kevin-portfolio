export const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

export const SKILLS = [
  { name: "React",       level: 85, icon: "⚛️", color: "#61DAFB" },
  { name: "Node.js",     level: 80, icon: "🟢", color: "#68A063" },
  { name: "JavaScript",  level: 82, icon: "🟨", color: "#F7DF1E" },
  { name: "MongoDB",     level: 75, icon: "🍃", color: "#47A248" },
  { name: "MySQL",       level: 72, icon: "🐬", color: "#4479A1" },
  { name: "HTML/CSS",    level: 90, icon: "🎨", color: "#E34F26" },
  { name: "Bootstrap",   level: 80, icon: "🅱️", color: "#7952B3" },
  { name: "C#",          level: 65, icon: "💜", color: "#9B4F96" },
  { name: "Git",         level: 75, icon: "🔀", color: "#F05032" },
  { name: "Express.js",  level: 78, icon: "⚡", color: "#999999" },
];

export const SKILL_CATEGORIES = [
  { title: "Frontend",  icon: "🎨", items: ["React", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"] },
  { title: "Backend",   icon: "⚙️", items: ["Node.js", "Express.js", "REST APIs", "MVC Pattern", "C#"] },
  { title: "Database",  icon: "🗄️", items: ["MongoDB", "MySQL", "Data Modeling", "CRUD Ops"] },
  { title: "Tools",     icon: "🛠️", items: ["Git", "GitHub", "VS Code", "Responsive Design"] },
];

export const FLOATING_TECH = ["React","Node.js","MongoDB","JS","CSS","HTML","Git","Express","MySQL","C#"];

export const ABOUT_INFO = [
  { icon: "📍", label: "Location",  value: "Surat, Gujarat, India" },
  { icon: "🎓", label: "Degree",    value: "BCA – VNSGU (2022–2025)" },
  { icon: "💼", label: "Status",    value: "Open to Opportunities" },
  { icon: "🌐", label: "Focus",     value: "Full Stack Web Development" },
  { icon: "📧", label: "Email",     value: "kevinvaghasiya11273@gmail.com" },
];

export const EDUCATION = [
  { year:"2022–2025", title:"Bachelor of Computer Application (BCA)", school:"VNSGU, Surat",    score:"SGPA 6.78", icon:"🎓", highlight:true  },
  { year:"2021–2022", title:"H.S.C. (Gujarat Board)",                 school:"Ashadeep School", score:"75%",       icon:"📚", highlight:false },
  { year:"2019–2020", title:"S.S.C. (Gujarat Board)",                 school:"Ganyog School",   score:"60%",       icon:"🏫", highlight:false },
];

export const CONTACT_INFO = [
  { icon:"📧", label:"Email",    value:"kevinvaghasiya11273@gmail.com", copyable:true  },
  { icon:"📱", label:"Phone",    value:"+91 84605 16282",               copyable:false },
  { icon:"📍", label:"Location", value:"Surat, Gujarat, India",         copyable:false },
];

export const PROJECT = {
  name:        "Forever Web",
  subtitle:    "Full Stack E-Commerce Platform",
  github:      "https://github.com/kevinvaghasiya192/Ecomm.git",
  description: "A complete online clothing store built entirely from scratch. Features a responsive React frontend, secure authentication, a functional shopping cart system, and full order management — deployed end-to-end as a production-ready MERN stack application.",
  features: [
    { icon:"🎨", title:"Frontend",  desc:"React + Tailwind CSS — responsive, mobile-first UI with smooth UX" },
    { icon:"⚙️", title:"Backend",   desc:"Node.js + Express — secure login, cart logic, and order APIs" },
    { icon:"🗄️", title:"Database",  desc:"MongoDB — product catalog, user data, and order records" },
  ],
  tags: ["React","Tailwind CSS","Node.js","Express.js","MongoDB","REST API","JWT Auth"],
};
