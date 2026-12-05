// Edit everything about your portfolio here.
import {
  SiReact, SiNodedotjs, SiFlutter, SiPhp, SiLaravel, SiJavascript,
  SiTypescript, SiTailwindcss, SiHtml5, SiCss, SiGit, SiMysql, SiFigma,
  SiPython, SiMongodb, SiFirebase, SiDocker, SiGithubactions,
  SiAndroidstudio, SiIntellijidea, SiJsonwebtokens,
} from "react-icons/si";
import { FaAws, FaCubes, FaLanguage, FaServer, FaSitemap } from "react-icons/fa";
import { FiCheckCircle, FiLayers, FiLock } from "react-icons/fi";
import { VscVscode } from "react-icons/vsc";

export const profile = {
  name: "Dhanith Randula",
  role: "Software Engineer",
  tagline:
    "I'm a Computer Engineering graduate with hands-on software development experience across mobile and web platforms, including a 6-month internship building production applications with Flutter, React, Node.js, and PHP. Skilled in full-stack development, database design, and Git-based collaborative workflows. Proven ability to deliver functional, well-tested software in team environments, with strong fundamentals in JWT-based security, REST APIs, and CI/CD pipelines. Seeking a Software Engineer role to apply strong problem-solving skills and contribute to scalable, high-impact projects.  ",
  location: "Polonnaruwa , Sri Lanka",
  email: "danithrandula@gmail.com",
  whatsapp: "+94 716669901",
  whatsappLink: "https://wa.me/94716669901",
  github: "https://github.com/Dhanith-Randula",
  linkedin: "https://www.linkedin.com/in/danith-randula-drr100/",
  cv: "/Dhanith_CV_SE.pdf",
};

export const techStack = [
  { name: "React", Icon: SiReact },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Flutter", Icon: SiFlutter },
  { name: "PHP", Icon: SiPhp },
  { name: "Laravel", Icon: SiLaravel },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "HTML5", Icon: SiHtml5 },
  { name: "CSS3", Icon: SiCss },
  { name: "MySQL", Icon: SiMysql },
  { name: "Git", Icon: SiGit },
  { name: "Figma", Icon: SiFigma },
  { name: "Docker", Icon: SiDocker },
  { name: "AWS", Icon: FaAws },


];

export const services = [
  {
    title: "Web Development",
    items: [
      // "Single Page Applications (SPAs)",
      // "Business Websites & Landing Pages",
      // "Portfolio websites",
    ],
  },
  {
    title: "Mobile Development",
    items: [
      // "Mobile-Responsive Web Applications", "Flutter Mobile Applications","Cross-Platform Solutions"
    ],
  },
  {
    title: "UI/UX Design & Prototyping",
    items: [
      // "UI Design with Figma ",
      // "UX Research & Improvements",
      // "Interactive Prototyping",
    ],
  },
];

export const projects = [
  {
  title: "Tuition Class and Student Management System",
  status: "Final Year Undergraduate Group Project, 2025",
  description:
    "A web-based tuition class and student management platform built with a microservices architecture, featuring React.js frontend, PHP & MySQL REST APIs, JWT-based RBAC security, and containerized CI/CD deployment with Docker, Jenkins, and AWS.",
  images: [
    "/Tuition/T1.jpg",
    "/Tuition/T2.jpg",
    "/Tuition/T3.jpg",
    "/Tuition/T4.jpg",
    "/Tuition/T5.jpg",
    "/Tuition/T6.jpg",
    "/Tuition/T7.jpg",
  ],
  technologies: ["React.js", "PHP", "MySQL", "REST APIs", "Docker", "Jenkins", "AWS"],
  highlights: [
    
  ],
  github: "https://gitlab.com/bawantha395/tcmslk-cicd-project",
  live: "#",
},
{
  title: "Down South Tourist Medical Health Project (Mobile & Web) ",
  status: "Third Year Undergraduate Group Project, 2023-2024",
  description:
    "A Flutter healthcare app that connects patients with medical centers and specialist doctors across Southern Sri Lanka. Patients can locate nearby clinics on Google Maps, book and track appointments, reach emergency contacts in one tap, and manage their profile through secure authentication.",
  images: [
    
    
  ],
  technologies: ["Flutter", "Dart", "React", "Node.js", "Express.js", "MongoDB", "Google Maps"],
  highlights: [
   
  ],
  github: "https://github.com/Dhanith-Randula/DownSouth-Medical-Center-Mobile-App.git",
  live: "#",
},
{
  title: "Store Locator Mobile App ",
  status: "Third Year Undergraduate Group Project, 2023",
  description:
    "A full-stack mobile app that helps customers find nearby stores selling the item they need. Customers search for products and see matching shops on Google Maps, while shop owners register their stores and manage their inventory. Built with Flutter, Node.js/Express, and MongoDB, with JWT-based authentication.",
  images: [
    
    
  ],
  technologies: ["Flutter", "Dart", "React", "Node.js", "Express.js", "MongoDB", "Google Maps"],
  highlights: [
  
  ],
  github: "https://github.com/Dhanith-Randula/Store-Locator-Mobile-App.git",
  live: "#",
},
{
  title: "Website for Introducing New Products ",
  status: "Second Year Undergraduate Project, 2023",
  description:
    "A full-stack web application for discovering, showcasing, and managing newly introduced products. Visitors get a responsive portal with a dynamic landing page, a product catalog with image galleries and pricing, category filtering, and real-time search. Administrators get a dashboard for creating, updating, and deleting products.",
  images: [
    "/Introducing/I1.jpg",
    "/Introducing/I2.jpg",
    
  ],
  technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "Git", "GitHub"],
  highlights: [
  // "A full-stack MERN web platform for showcasing and managing newly launched products. It features categorized browsing, real-time search, an admin dashboard with multi-image uploads, user authentication, and an EmailJS-powered contact form, all in a responsive UI."
  ],
  github: "https://github.com/Dhanith-Randula/Introduction-New-Product-Web-Project.git",
  live: "#",
},
{
  title: "Student Management System",
  status: "First Year Undergraduate Project, 2023",
  description:
    "A desktop GUI application that streamlines the management of student records. It replaces manual record keeping with a simple interface where users can create, view, update, and delete student information quickly and consistently.",
  images: [
    "/Student Management/I1.jpg",
    "/Student Management/I2.jpg",
    "/Student Management/I3.jpg",
  ],
  technologies: ["C#", "WPF", "XAML", ".NET", "GitHub"],
  highlights: [
    // "A Windows desktop application for managing student records, built with C# and WPF. It supports full CRUD operations (add, view, update, delete) through a clean graphical interface."
  ],
  github: "https://github.com/Dhanith-Randula/Student-Management-GUI-Application.git",
  live: "#",
},
{
  title: "Mobile Phone Price Prediction Using Machine Learning",
  status: "Third Year Undergraduate Project",
  description:
    "An end-to-end machine learning project that predicts smartphone prices from hardware specifications. Built with Python and Scikit-learn on a dataset of 1,256 phones, it uses a Random Forest Regressor tuned with GridSearchCV and exports the trained model for deployment.",
  images: [
    "/Mobile/P1.jpg",
    "/Mobile/P2.jpg",
    "/Mobile/P3.jpg",
    "/Mobile/P4.jpg",
    
  ],
  technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Random Forest Regression", "GridSearchCV", "Pickle", "Jupyter Notebook"],
  highlights: [
    // "A Windows desktop application for managing student records, built with C# and WPF. It supports full CRUD operations (add, view, update, delete) through a clean graphical interface."
  ],
  github: "https://github.com/Dhanith-Randula/Mobile-Phone-Price-Prediction-ML-Project.git",
  live: "#",
},
{
  title: "High-Performance Password Cracker",
  status: "Final Year Undergraduate Project",
  description:
    "A high-performance computing project that benchmarks brute-force SHA-256 password recovery across four implementations: Serial, OpenMP, CUDA, and a Hybrid CPU+GPU version. The GPU-accelerated version achieved up to 1000x speedup over the serial baseline.",
  images: [
    "/HPC/H1.jpg",
    "/HPC/H2.jpg",
    "/HPC/H3.jpg",
    "/HPC/H4.jpg",
  ],
  technologies: ["C", "CUDA C", "OpenMP", "OpenSSL (SHA-256 hashing)", "NVIDIA CUDA Toolkit", "developed on Windows via WSL"],
  highlights: [
    // "A Windows desktop application for managing student records, built with C# and WPF. It supports full CRUD operations (add, view, update, delete) through a clean graphical interface."
  ],
  github: "https://github.com/Dhanith-Randula/High-Preformance-Computing.git",
  live: "#",
},
{
  title: "Face Recognition Attendance System",
  status: "Third Year Undergraduate Project",
  description:
    "A real-time face recognition attendance system built with OpenCV and a custom CNN (TensorFlow/Keras). It detects faces live, classifies them against registered users, logs attendance to CSV with a timestamp, and confirms each entry with voice feedback.",
  images: [
    "/AI/A1.jpg",
    "/AI/A2.jpg",
    "/AI/A3.jpg",
    
  ],
  technologies: ["Python", "OpenCV", "TensorFlow/Keras (CNN)", "Scikit-learn", "NumPy"],
  highlights: [
    // "A Windows desktop application for managing student records, built with C# and WPF. It supports full CRUD operations (add, view, update, delete) through a clean graphical interface."
  ],
  github: "https://github.com/Dhanith-Randula/Face-Recognition-AI-Project.git",
  live: "#",
},
];

export const careerTimeline = [
  {
    period: "2019",
    type: "Education",
    role: "G.C.E. Advanced Level — Physical Science",
    organization: "Royal Central College, Polonnaruwa",
    highlights: [
      "Combined Mathematics: A | Chemistry: A | Physics: B (Z-Score: 1.4729)",
    ],
  },
  {
    period: "2021 – 2026",
    type: "Education",
    role: "B.Sc. Eng (Hons) in Computer Engineering",
    organization: "Faculty of Engineering, University of Ruhuna",
    highlights: [
      // "Undergraduate studies in software engineering, web & mobile development, databases, and AI/ML.",
    ],
  },
  {
    period: "Jul 2024 – Jan 2025",
    type: "Experience",
    role: "Intern Software Engineer",
    organization: "eSupport Technologies (Pvt) Ltd, Colombo",
    highlights: [
      "Developed and maintained Flutter mobile application interfaces for SmartVaathi, Showzs, and a chat application.",
      "Integrated backend REST APIs for login, registration, OTP verification, user profiles, contact management, live events, upcoming movies, and chat functionality. ",
      "Implemented mobile application features including ticket booking, payment flows, individual and group chats, voice/video call interfaces, QR scanning, and dark/light themes. ",
      "Integrated Firebase services and explored database management concepts to support application functionality and data handling.",
      "Debugged application issues, improved UI responsiveness, and refined layouts, icons, and navigation to enhance usability and consistency.",
      "Collaborated with the development team using Git/GitHub and strengthened practical skills in Flutter development, API integration, troubleshooting, and mobile application maintenance.",
      "Technologies: Flutter, Dart, REST APIs, Firebase, MySQL, Git, GitHub "
    ],
  }
];

export const skillCategories = [
  {
    category: "Programming Languages",
    skills: [
      { name: "JavaScript", Icon: SiJavascript },
      { name: "Python", Icon: SiPython },
      { name: "PHP", Icon: SiPhp },
    ],
  },
  {
    category: "Web & Mobile Development",
    skills: [
      { name: "React", Icon: SiReact },
      { name: "Flutter", Icon: SiFlutter },
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "HTML", Icon: SiHtml5 },
      { name: "CSS", Icon: SiCss },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MySQL", Icon: SiMysql },
      { name: "MongoDB", Icon: SiMongodb },
      { name: "Firebase", Icon: SiFirebase },
    ],
  },
  {
    category: "DevOps & Tools",
    skills: [
      { name: "Docker", Icon: SiDocker },
      { name: "Git", Icon: SiGit },
      { name: "CI/CD Pipelines", Icon: SiGithubactions },
      { name: "AWS", Icon: FaAws },
      { name: "REST APIs", Icon: FaServer },
    ],
  },
  {
    category: "IDEs",
    skills: [
      { name: "VS Code", Icon: VscVscode },
      { name: "Android Studio", Icon: SiAndroidstudio },
      { name: "IntelliJ IDEA", Icon: SiIntellijidea },
    ],
  },
  {
    category: "Concepts",
    skills: [
      { name: "JWT-based RBAC", Icon: SiJsonwebtokens },
      { name: "Input Validation", Icon: FiCheckCircle },
      { name: "Password Hashing", Icon: FiLock },
      { name: "MERN Stack", Icon: FiLayers },
      { name: "MVC Architecture", Icon: FaSitemap },
      { name: "OOP", Icon: FaCubes },
    ],
  },
  {
    category: "Languages",
    skills: [
      { name: "English", Icon: FaLanguage },
      { name: "Sinhala", Icon: FaLanguage },
    ],
  },
];

export const certifications = [
  {
    name: "Meta React Specialization",
    company: "Meta · Coursera",
    credentialUrl: "https://coursera.org/share/e605656ce949658fecf7364d7b06312f",
  },
  {
    name: "Advanced React",
    company: "Meta · Coursera",
    credentialUrl: "https://coursera.org/share/9b74be88cb61e5f2abae7b2960ff44cb",
  },
  {
    name: "React Basics",
    company: "Meta · Coursera",
    credentialUrl: "https://coursera.org/share/fb679d9b97145e7e17e2db41940f74a1",
  },
  {
    name: "Google Cybersecurity Professional Certificate",
    company: "Google · Coursera",
    credentialUrl: "https://coursera.org/share/5770ce6786b455e6fb3ae7f3a26ff111",
  },{
    name: "Foundations of Cybersecurity",
    company: "Google · Coursera",
    credentialUrl: "https://coursera.org/share/7cce40edfc41269fdc859ecd77ff33ef",
  },{
    name: "Introduction to Front-End Development",
    company: "Meta · Coursera",
    credentialUrl: "https://coursera.org/share/54a8a30bbac84e1d36bb09b8289f2aa6",
  },{
    name: "Play It Safe: Manage Security Risks",
    company: "Google · Coursera",
    credentialUrl: "https://coursera.org/share/f4dfc1f1bb5d68f2cbcc75b1f41610cb",
  },{
    name: "Connect and Protect: Networks and Network Security",
    company: "Google · Coursera",
    credentialUrl: "https://coursera.org/share/9f6e982d1e89ea4733eab25f0eca6dc9",
  },{
    name: "Tools of the Trade: Linux and SQL",
    company: "Google · Coursera",
    credentialUrl: "https://coursera.org/share/8e91a59fedf2198f619608220fa7c74b",
  },{
    name: "Assets, Threats, and Vulnerabilities",
    company: "Google · Coursera",
    credentialUrl: "https://coursera.org/share/ae4e7d7a9ac96d0a993a9fc10e190ae0",
  },{
    name: "Sound the Alarm: Detection and Response",
    company: "Google · Coursera",
    credentialUrl: "https://coursera.org/share/6a1becd4d472d6db473a8c0c67b9a368",
  },{
    name: "Automate Cybersecurity Tasks with Python",
    company: "Google · Coursera",
    credentialUrl: "https://coursera.org/share/f017973ef50a6adebb21bb89d88067e4",
  },{
    name: "Put It to Work: Prepare for Cybersecurity Jobs",
    company: "Google · Coursera",
    credentialUrl: "https://coursera.org/share/1b2a42f7b0e1ea551fb5726e0d2a40f5",
  },
  {
    name: "Accelerate Your Job Search with AI",
    company: "Google · Coursera",
    credentialUrl: "https://coursera.org/share/402b7a9cab715dd31b226c070f647ef9",
  },
  {
    name: "Programming with JavaScript",
    company: "Meta · Coursera",
    credentialUrl: "https://coursera.org/share/337e2b45af52bf565a3b951aace95da3",
  },
  {
    name: "Flutter and Dart: Developing iOS, Android, and Mobile Apps",
    company: "IBM · Coursera",
    credentialUrl: "https://coursera.org/share/cddae68529900d245a889b577ccd2ddd",
  },
  {
    name: "Version Control",
    company: "Meta · Coursera",
    credentialUrl: "https://coursera.org/share/f048ae1cf0bd0ba412f04c9dcdb25463",
  },
];
