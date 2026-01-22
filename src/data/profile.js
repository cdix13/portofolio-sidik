export const profile = {
  name: "Sidik Saepudin",
  title: "Senior Frontend Engineer",
  location: "Bandung, West Java, Indonesia",
  email: "sidiksaepudin13@gmail.com",
  phone: "+6285659691189",

  social: {
    github: "https://github.com/cdix13",
    linkedin: "https://www.linkedin.com/in/sidik-saepudin-b4845913a",
  },

  summary: "Results-oriented web developer with more than 10 years of expertise, offering extensive experience in design, layout, and modern web technologies. Highly skilled in various programming languages and frameworks, with a passion for building scalable, user-friendly applications.",

  about: {
    intro: "I'm a passionate software engineer who loves turning complex problems into elegant, user-friendly solutions.",
    description: "With over a decade of experience in web development, I've worked across the full stack - from crafting pixel-perfect frontends to designing robust backend systems. Currently, I'm focused on building exceptional user experiences at Mekari, where I lead frontend initiatives and drive technical excellence.",
    highlights: [
      { label: "Years Experience", value: "10+" },
      { label: "Companies", value: "4" },
      { label: "Technologies", value: "15+" },
    ]
  },

  skills: {
    frontend: [
      { name: "React", icon: "react" },
      { name: "Vue.js", icon: "vuejs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "TailwindCSS", icon: "tailwind" },
    ],
    backend: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Ruby on Rails", icon: "rails" },
      { name: "Django", icon: "django" },
      { name: "Laravel", icon: "laravel" },
      { name: "GraphQL", icon: "graphql" },
    ],
    tools: [
      { name: "Git", icon: "git" },
      { name: "Docker", icon: "docker" },
      { name: "Datadog", icon: "datadog" },
    ]
  },

  experience: [
    {
      id: 1,
      company: "Mekari",
      role: "Senior Frontend Engineer",
      location: "Jakarta, Indonesia",
      period: "June 2020 - Present",
      current: true,
      achievements: [
        "Created monitoring FE with Datadog for improved observability",
        "Built reusable code components to utilize across projects and minimize costs",
        "Contributed to back-end experience and collaborated on APIs",
        "Participated in pre-project analysis and technical assessments to validate user-friendly interfaces",
        "Managed project and web strategic planning for entire team",
        "Troubleshot website on different browsers to ensure quality"
      ]
    },
    {
      id: 2,
      company: "Rukita",
      role: "Frontend Engineer",
      location: "Jakarta, Indonesia",
      period: "January 2020 - May 2020",
      current: false,
      achievements: [
        "Developed frontend using React and TypeScript",
        "Integrated GraphQL for efficient API connections",
        "Built internal tools backoffice and website",
        "Contributed to backend development using Django"
      ]
    },
    {
      id: 3,
      company: "Pomona",
      role: "Senior Frontend Engineer",
      location: "Jakarta, Indonesia",
      period: "January 2018 - December 2019",
      current: false,
      achievements: [
        "Developed frontend using React and TypeScript",
        "Utilized GraphQL for API connections",
        "Created internal tools including CRM app, Verifier app, and Brand Dashboard app",
        "Initiated TypeScript adoption with ReactJS across the team"
      ]
    },
    {
      id: 4,
      company: "Pomona",
      role: "Backend Software Engineer",
      location: "Jakarta, Indonesia",
      period: "January 2016 - December 2018",
      current: false,
      achievements: [
        "Added new features for internal tools Dashboard using Ruby on Rails",
        "Optimized database queries for selecting items",
        "Created new page with chart for overall summary on dashboard app",
        "Fixed bugs and improved application stability"
      ]
    },
    {
      id: 5,
      company: "Butik Dukomsel",
      role: "Software Engineer",
      location: "Bandung, Indonesia",
      period: "January 2012 - December 2014",
      current: false,
      achievements: [
        "Managed E-Commerce site butikdukomsel.com",
        "Integrated APIs from other E-commerce sites for stock and price synchronization",
        "Managed E-Commerce platforms using Opencart and Prestashop",
        "Developed solutions using PHP",
        "Managed server infrastructure hosting the site"
      ]
    }
  ],

  projects: [
    {
      id: 1,
      title: "E-Commerce Platform Integration",
      description: "Built API integrations connecting multiple e-commerce platforms for real-time stock and price synchronization",
      tech: ["PHP", "REST API", "Opencart", "Prestashop"],
      link: null
    },
    {
      id: 2,
      title: "CRM Application",
      description: "Developed a comprehensive CRM tool for managing customer relationships and business workflows",
      tech: ["React", "TypeScript", "GraphQL", "Django"],
      link: null
    },
    {
      id: 3,
      title: "Brand Dashboard",
      description: "Created analytics dashboard for brands to track performance metrics and generate insights",
      tech: ["React", "TypeScript", "Ruby on Rails", "Charts"],
      link: null
    },
    {
      id: 4,
      title: "Frontend Monitoring System",
      description: "Implemented comprehensive frontend monitoring using Datadog for real-time performance tracking",
      tech: ["React", "Datadog", "Performance Monitoring"],
      link: null
    }
  ],

  education: {
    degree: "Bachelor of Science",
    field: "Information Technology",
    institution: "Indonesian Computer University",
    location: "Bandung, Indonesia",
    year: "2016"
  },

  languages: [
    { name: "Indonesian", level: "Native" },
    { name: "English", level: "Intermediate (B1)" }
  ]
};
