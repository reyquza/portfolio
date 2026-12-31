/*
 * Portfolio content
 * -----------------
 * Update this file when experience, projects, courses, or skills change.
 * Layout is defined in index.html and styling is defined in css/style.css.
 */
window.portfolioContent = {
  profileLinks: {
    github: "https://github.com/reyquza?tab=repositories",
    // Paste the full LinkedIn profile URL here to show it in the header and hero.
    linkedin: "https://www.linkedin.com/in/ray-ichinose-1371473ba/",
  },

  experience: [
    {
      role: "Student Researcher",
      organization: "LLMATCH, Matsuo-Iwasawa Laboratory, The University of Tokyo",
      period: "Oct 2026 — Present",
      points: [
        "Researching inference optimization for VLM agent that play Minecraft through screen input and computer use.",
        "Built a lightweight local VLM agent that can survive from creeper explosion.",
      ],
    },
    {
      role: "AI / Full-Stack Engineering Intern",
      organization: "2WINS Inc.",
      period: "Sep 2026 — Present",
      points: [
        "Build client AI systems end to end across frontend, backend, databases, AI models, and deployment.",
      ],
    },
    {
      role: "Research Intern (Data Science)",
      organization: "Goda Laboratory, Department of Chemistry, The University of Tokyo",
      period: "Sep 2026 — Nov 2026",
      points: [
        "Developing AI to detect Parkinson's disease from fruit-fly movement as an alternative to mice.",
        "Built the pipeline from raw laboratory video as AI lead using PyTorch, YOLO; work in English in an international team.",
      ],
    },
  ],

  projects: [
    {
      type: "VLA/LLM Research",
      title: "Minecraft VLA Agent",
      description: "A lightweight vision-language agent that runs locally on a 6 GB GPU. Fine-tuned model with QLoRA and quantized it for real-time decisions. Our model can now survive creeper explosions. The image above is merely a demo of my research.",
      technologies: ["Python", "PyTorch", "World models", "QLoRA", "Quantization"],
      image: {
        src: "./assets/LLMATCH-demo.jpg",
        alt: "LLMATCH's demo",
        loading: "eager",
        fetchPriority: "high",
      },
      privateReason: "Code is not publicly shared currently since my paper has not published yet.",
    },
    {
      type: "AI Learning Application",
      title: "NextLearn",
      description: "Built in one month so my sister could use AI-assisted learning without an expensive service. Includes question registration, scheduling, explanations, and automatic grading.",
      technologies: ["FastAPI", "PostgreSQL", "Docker", "LLM API"],
      video: {
        src: "./assets/nextlearn-demo.mp4",
        label: "NextLearn application demonstration",
      },
      links: [
        { label: "GitHub ↗", url: "https://github.com/reyquza/study-app" },
      ],
    },
    {
      type: "Computer Architecture",
      title: "4-bit CPU from Scratch",
      description: "Designed a CPU from Boolean algebra up in one week, including a custom instruction set and assembly language. Wired logic-gate ICs on breadboards with six instructions and a 16-instruction ROM.",
      technologies: ["Logic Circuits", "Instruction Set Design", "Digital Electronics"],
      image: {
        src: "./assets/cpu_img.jpg",
        alt: "Handmade CPU",
      },
    },
    {
      type: "Game Dev",
      title: "Watermelon Game Clone",
      description: "Built a library-free Watermelon Game clone in pure C for terminals, featuring a scratch-built rigid-body physics engine and an explosive merge mechanic. Reduced bandwidth by 400x (5 MB/s to 11 KB/s) via diff-based rendering and sub-character anti-aliasing.",
      technologies: ["C", "Physics Simulation", "Terminal UI"],
      image: {
        src: "./assets/suika_demo.png",
        alt: "Watermelon Game",
      },
      links: [
        { label: "GitHub ↗", url: "https://github.com/reyquza/Waltermelon-game" },
      ],
    },
    {
      type: "Web Application",
      title: "Real-time Chat App",
      description: "A LINE-style real-time chat application with access control and duplicate DM prevention using REST + WebSocket, originally built as an internship skill test and published with explicit company permission, which I plan to migrate from SQLite to PostgreSQL to improve write concurrency and handle high-volume message traffic.",
      technologies: ["Next.js", "TypeScript", "FastAPI", "SQLAlchemy", "SQLite", "WebSocket"],
      video: {
        src: "./assets/relay-demo.mp4",
        label: "Relay application demonstration",
      },
      links: [
        { label: "GitHub ↗", url: "https://github.com/reyquza/2WINS_skill_test" },
      ],
    },
    {
      type: "Scientific Computing · Course Project",
      title: "Evolutionary Dynamics Simulations",
      description: "Numerical simulations and analysis of evolutionary phenomena including neutral evolution and sexual reproduction.",
      note: "Course grade: A+",
      technologies: ["Python", "NumPy", "Matplotlib"],
      images: [
        {
          src: "./assets/3.png",
          alt: "Simulation comparing rare trait frequency in a large population and a population bottleneck",
        },
        {
          src: "./assets/normal.png",
          alt: "Host-parasite spatial patterns and population dynamics from a numerical simulation",
        },
      ],
      links: [
        { label: "GitHub ↗", url: "https://github.com/reyquza/Evolution_Simulation-UTokyo" },
      ],
    },
    {
      type: "Data Analysis · Course Project",
      title: "Ocean Data Analysis",
      description: "Analyzed approximately 20 GB of ocean data and combined derived tropical cyclone heat potential with storm-track data for intensity prediction, reaching roughly 70% accuracy.",
      technologies: ["Python", "xarray", "dask", "scikit-learn"],
      image: {
        src: "./assets/KHANUN.png",
        alt: "Map showing typhoon heat potential and the path of Typhoon Khanun",
      },
      privateReason: "Code is not publicly shared currently.",
    },
  ],

  education: [
    {
      title: "B.Eng., Information and Communication Engineering",
      organization: "The University of Tokyo",
      period: "Apr 2025 — Mar 2029 (expected)",
      details: [
        "Coursework spans AI, computing systems, electronics, and quantum mechanics.",
        "Second year: all courses A or above, with an average above 90/100.",
      ],
    },
    {
      title: "Large Language Model Course I",
      organization: "Matsuo-Iwasawa Laboratory",
      period: "Completed Sep 2026",
      status: "Completed",
    },
    {
      title: "AI Quant Trading Course",
      organization: "Matsuo-Iwasawa Laboratory",
      period: "Completed Nov 2026",
      status: "Completed",
    },
  ],

  recognition: [
    {
      title: "Keyence Foundation Scholarship",
      description: "Selected at university entrance",
      date: "Apr 2025",
    },
    {
      title: "LLMATCH Student Researcher",
      description: "Selected by the Matsuo-Iwasawa Laboratory",
      date: "Oct 2026",
    },
  ],

  skills: [
    {
      category: "Programming",
      items: ["Python", "TypeScript", "JavaScript", "C", "C++", "Rust", "SQL", "R"],
    },
    {
      category: "Web / Cloud",
      items: ["Next.js", "FastAPI", "PostgreSQL", "SQLAlchemy", "AWS", "Docker", "Linux", "Git"],
    },
    {
      category: "AI / ML",
      items: ["PyTorch", "Hugging Face transformers", "LoRA / QLoRA", "YOLO", "scikit-learn"],
    },
  ],
};
