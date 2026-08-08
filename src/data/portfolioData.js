// ============================================================
// portfolioData.js — Centralized configuration for Sehajpreet Kaur's Portfolio
// All external links, personal info, and content in one place.
// ============================================================

export const personalInfo = {
  name: "Sehajpreet Kaur",
  firstName: "Sehajpreet",
  brandName: "Sehajpreet Kaur",
  title: "Software Developer & ML Enthusiast",
  location: "Bhopal, India",
  phone: "+91 70099-27836",
  emails: {
    primary: "14ksehaj@gmail.com",
    secondary: "14ksehaj@gmail.com",
  },
  summary:
    "B.Tech CSE final-year student with hands-on experience in software development and ML. Proficient in C++, Python, JavaScript, SQL, React, and PyTorch. Solved 600+ DSA problems; built and deployed multiple full-stack projects.",
  resumeUrl: "/Sehajpreet_Kaur_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/sehaj141",
  linkedin: "https://www.linkedin.com/in/sehajpreet-kaur-428902291",
  leetcode: "https://leetcode.com/sehaj_14",
  instagram: "https://instagram.com/sehaj.14",
};

export const heroContent = {
  greeting: "Hi, I'm Sehajpreet Kaur",
  titleHighlight: "Software Developer & ML Enthusiast",
  subtitle:
    "B.Tech CSE student passionate about building scalable full-stack applications, intelligent AI models, and solving complex DSA problems.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:14ksehaj@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Sehajpreet,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Sehajpreet_Kaur_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Sehajpreet Kaur</span>, a final-year B.Tech Computer Science & Engineering student at Vellore Institute of Technology, Bhopal specializing in AI & ML with a 9.11/10 GPA. Solved 600+ DSA problems and passionate about engineering scalable full-stack platforms, LLMs, and real-time AI companions.`,
  techStack: ["React", "Python & PyTorch", "Java & Spring Boot"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust full-stack and AI-driven applications.",
  cards: [
    {
      number: "01",
      title: "Research & Problem Formulation",
      text: "Analyzing system requirements, algorithmic efficiency, and model architectures to build optimal technical foundations.",
    },
    {
      number: "02",
      title: "Architecture & System Design",
      text: "Designing REST APIs, schema structures, microservices, and asynchronous communication workflows for scalable performance.",
    },
    {
      number: "03",
      title: "Development & Optimization",
      text: "Writing clean, maintainable C++, Java, Python, and JavaScript code backed by robust DSA principles and clean design patterns.",
    },
    {
      number: "04",
      title: "Deployment & Delivery",
      text: "Containerizing with Docker, managing cloud infrastructure on AWS/Vercel/Render, and delivering high-quality production platforms.",
    },
  ],
  endText: "Ready to build!",
};

// Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "C++", level: 95 },
        { name: "Python", level: 92 },
        { name: "Java", level: 90 },
        { name: "JavaScript", level: 88 },
        { name: "SQL", level: 85 },
        { name: "HTML & CSS", level: 92 }
      ]
    },
    {
      title: "AI / Machine Learning",
      skills: [
        { name: "PyTorch & TensorFlow", level: 88 },
        { name: "Scikit-learn", level: 90 },
        { name: "Pandas & NumPy", level: 92 },
        { name: "NLP & LLMs (Llama 3)", level: 88 },
        { name: "Deep Learning & ANN", level: 85 },
        { name: "Applied ML", level: 88 }
      ]
    },
    {
      title: "Full Stack & Web",
      skills: [
        { name: "React", level: 92 },
        { name: "Node.js & Express.js", level: 88 },
        { name: "Spring Boot", level: 85 },
        { name: "TypeScript", level: 82 },
        { name: "REST APIs & Microservices", level: 90 }
      ]
    },
    {
      title: "Databases & Cloud",
      skills: [
        { name: "PostgreSQL", level: 88 },
        { name: "Supabase", level: 85 },
        { name: "MongoDB", level: 85 },
        { name: "Redis", level: 80 },
        { name: "AWS (EC2, S3, Lambda, DynamoDB)", level: 82 }
      ]
    },
    {
      title: "DevOps & Tools",
      skills: [
        { name: "Docker", level: 85 },
        { name: "Git & GitHub", level: 92 },
        { name: "Linux", level: 88 },
        { name: "WebSocket & Web Speech API", level: 88 },
        { name: "Ollama", level: 85 }
      ]
    },
    {
      title: "Core Computer Science",
      skills: [
        { name: "Data Structures & Algorithms (600+ Solved)", level: 95 },
        { name: "System Design", level: 85 },
        { name: "OOP", level: 90 },
        { name: "Operating Systems", level: 88 },
        { name: "DBMS", level: 88 },
        { name: "Computer Networks & Distributed Systems", level: 85 }
      ]
    }
  ]
};

export const contentCreation = {
  badge: "Featured AI & Software Systems",
  heading: "Building Voice AI Agents & Cloud Platforms",
  description: "Demonstrating real-world software engineering, voice AI companions, cloud storage engines, and machine learning pipelines.",
  categories: [
    {
      title: "Real-Time Voice AI Companion",
      description: "Voice-enabled conversational AI using React, Node.js, Llama 3 via Ollama, and WebSockets.",
      stats: "EmpathAI Project",
      icon: "🎙️"
    },
    {
      title: "Intelligent Cloud Storage",
      description: "Enterprise cloud storage platform supporting 10,000+ files with PostgreSQL indexing and <200ms search.",
      stats: "VaultFlow Platform",
      icon: "☁️"
    },
    {
      title: "Hindi Sentiment Analysis Model",
      description: "NLP sentiment classification pipeline built with Scikit-learn, achieving 85% accuracy on custom datasets.",
      stats: "AI/ML Pipeline",
      icon: "🧠"
    },
    {
      title: "Competitive Problem Solving",
      description: "600+ Data Structures & Algorithms problems solved with focus on optimal time & space complexity.",
      stats: "600+ DSA Solved",
      icon: "⚡"
    }
  ]
};

export const leadershipList = [
  {
    title: "Vellore Institute of Technology (VIT) Bhopal",
    description: "Maintained a 9.11/10 GPA in B.Tech CSE (AI-ML Specialization), solved 600+ DSA problems across LeetCode & Codeforces, and built production full-stack systems.",
    role: "Academic & Technical Excellence",
    badge: "9.11 CGPA"
  },
  {
    title: "Voice AI Companion (EmpathAI) Architect",
    description: "Engineered voice assistant integrating Llama 3 via Ollama, cutting response latency by 30% through optimized WebSocket streaming.",
    role: "Voice AI Architect",
    badge: "Voice AI"
  },
  {
    title: "VaultFlow Cloud Platform Engineer",
    description: "Architected full-stack cloud platform with 40+ REST APIs, JWT authentication, RBAC, and high-performance metadata search.",
    role: "Cloud Systems Architect",
    badge: "Cloud Systems"
  },
  {
    title: "Finance Club & Dramatics Club (2023 - 2025)",
    description: "Active core member managing event logistics, financial budgeting, team coordination, and stage performances across university summits and cultural productions.",
    role: "Core Member",
    badge: "2023 - 2025"
  },
  {
    title: "House Captain (2018 - 2022)",
    description: "Led house team operations, student council events, intra-school sports competitions, and cultural festivals at Kendriya Vidyalaya Shikar D.B.N.",
    role: "House Captain [Kendriya Vidyalaya Shikar DBN]",
    badge: "Leadership & Student Council"
  }
];

export const internshipsList = [
  {
    organization: "ZIDIO DEVELOPMENT",
    role: "Frontend Web Developer",
    duration: "July 2026 - Present",
    skills: ["Frontend Development", "React", "Responsive UI", "Web Performance", "Clean Architecture"],
    tech: ["React", "JavaScript", "HTML5", "CSS3", "Git"]
  }
];

export const softSkillsList = [
  { name: "Problem Solving", icon: "🧩", desc: "Solved 600+ DSA problems with strong focus on algorithmic efficiency and data structures." },
  { name: "System Thinking", icon: "⚡", desc: "Architecting end-to-end full-stack platforms with microservices, REST APIs, and RBAC security." },
  { name: "Team Collaboration", icon: "🤝", desc: "Working seamlessly across frontend, backend, and machine learning teams to ship production projects." },
  { name: "Adaptability", icon: "🌟", desc: "Quickly mastering state-of-the-art frameworks like PyTorch, Spring Boot, React, and Ollama." }
];

export const projects = [
  {
    id: "empathai",
    number: "01",
    badge: "🚀 Voice AI Flagship",
    title: "EmpathAI : Real-Time Multilingual AI Therapy Companion",
    description:
      "Engineered a full-stack voice-enabled AI assistant using React and Node.js, integrating LLAMA 3.x via Ollama to deliver real-time, low-latency conversational therapy. Reduced latency in real-time conversational responses by 30% through WebSocket communication and asynchronous processing.",
    techTags: [
      "React",
      "Node.js",
      "Express.js",
      "TypeScript",
      "Ollama (Llama 3)",
      "WebSocket",
      "Web Speech API",
    ],
    links: {
      github: "https://github.com/sehaj141",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "vaultflow",
    number: "02",
    badge: "⚡ Full Stack Cloud Platform",
    title: "VaultFlow – Intelligent Cloud Storage & Collaboration Platform",
    description:
      "Built a full-stack cloud storage platform with 40+ REST APIs, JWT authentication, RBAC, file sharing, version history, and activity logging. Designed a scalable architecture supporting 10,000+ files with optimized PostgreSQL indexing and <200 ms metadata search. Deployed using Vercel, Render, and Supabase.",
    techTags: ["Java", "Spring Boot", "React", "PostgreSQL", "Supabase", "Docker", "Vercel", "Render"],
    links: {
      github: "https://github.com/sehaj141",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "sentiment-analysis",
    number: "03",
    badge: "🧠 AI / NLP Pipeline",
    title: "Sentiment Analysis Pipeline for Hindi Text",
    description:
      "Developed a sentiment analysis pipeline for Hindi text using Python and Scikit-learn, achieving 85% accuracy on custom datasets through advanced linguistic feature engineering, TF-IDF vectorization, and NLTK text processing.",
    techTags: ["Python", "Scikit-learn", "Pandas", "NumPy", "TF-IDF", "NLTK", "AI/ML"],
    links: {
      github: "https://github.com/sehaj141",
      demo: null,
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    {
      name: "Graph Theory Programming Camp",
      issuer: "AlgoUniversity (Mentored by Codeforces Master)",
      icon: "📊",
    },
    {
      name: "Applied Machine Learning in Python",
      issuer: "University of Michigan (Coursera)",
      icon: "🧠",
    },
    {
      name: "Introduction to Internet of Things (Elite — 84%)",
      issuer: "NPTEL (IIT Kharagpur / Swayam)",
      icon: "🌐",
    },
    {
      name: "Frontend Web Developer Certification",
      issuer: "Zidio Development",
      icon: "💻",
    },
    {
      name: "B.Tech CSE Specialization in AI-ML (GPA: 9.11/10)",
      issuer: "Vellore Institute of Technology, Bhopal",
      icon: "🎓",
    },
    {
      name: "Class 12th Science — 93.2% Distinction",
      issuer: "K.V Shikar D.B.N",
      icon: "📜",
    },
  ],
  viewAllUrl: "https://www.linkedin.com/in/sehajpreet-kaur-428902291",
};

export const education = {
  degree: "B.Tech – Computer Science & Engineering (AI-ML)",
  institution: "Vellore Institute of Technology, Bhopal",
  cgpa: "9.11 / 10",
  graduation: "2027",
  twelfth: "Class 12th (K.V Shikar D.B.N) – 93.2%",
  tenth: "Class 10th – Distinction",
};

export const footerContent = {
  taglines: [
    "Software Engineering & ML",
    "C++ · Python · React · Spring Boot",
    "Full Stack & Voice AI Solutions",
  ],
  credential: "B.Tech CSE (AI-ML) · VIT Bhopal (GPA 9.11)",
  copyright: `© ${new Date().getFullYear()} Sehajpreet Kaur | Built with React & Vite`,
};

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
