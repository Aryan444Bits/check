export const resumeData = {
  personalInfo: {
    fullName: "Saurabh Dwivedi",
    title: "Artificial Intelligence & Data Science Undergraduate",
    location: "Guna, Madhya Pradesh, India",
    phone: "+91-7887262513",
    email: "Saurabhdwivedi6486@gmail.com",
    github: "https://github.com", // Linked in resume
    linkedin: "https://linkedin.com", // Linked in resume
    hackerrank: "https://hackerrank.com", // Linked in resume
    summary: "Artificial Intelligence & Data Science undergraduate with hands-on experience in Machine Learning, Natural Language Processing (NLP), and Data Analysis. Skilled in Python, SQL, Scikit-learn, Pandas, and NumPy. Completed a Data Science internship, engineered AI-driven projects, and solved 200+ Data Structures & Algorithms problems."
  },
  skills: [
    {
      category: "Programming Languages",
      items: [
        { name: "Python", level: 90 },
        { name: "SQL", level: 85 },
        { name: "Java", level: 75 },
        { name: "C", level: 70 }
      ]
    },
    {
      category: "ML & AI",
      items: [
        { name: "Machine Learning", level: 88 },
        { name: "Deep Learning", level: 80 },
        { name: "Scikit-learn", level: 88 },
        { name: "TensorFlow", level: 75 },
        { name: "PyTorch", level: 75 },
        { name: "Pandas", level: 90 },
        { name: "NumPy", level: 90 },
        { name: "Matplotlib", level: 85 },
        { name: "XGBoost", level: 80 },
        { name: "NLP", level: 85 },
        { name: "Intent Recognition", level: 80 },
        { name: "CNN", level: 82 },
        { name: "LSTM", level: 78 },
        { name: "Transformers", level: 75 },
        { name: "LLMs", level: 78 },
        { name: "Hugging Face", level: 80 },
        { name: "Computer Vision", level: 80 },
        { name: "OpenCV", level: 82 },
        { name: "Statistics", level: 85 },
        { name: "Hypothesis Testing", level: 80 }
      ]
    },
    {
      category: "Concepts & Architecture",
      items: [
        { name: "Data Structures & Algorithms", level: 85 },
        { name: "OOP", level: 80 },
        { name: "Data Preprocessing", level: 90 },
        { name: "Feature Engineering", level: 85 },
        { name: "Model Training & Evaluation", level: 88 },
        { name: "REST APIs", level: 75 },
        { name: "MVC Architecture", level: 75 }
      ]
    },
    {
      category: "Tools & Platforms",
      items: [
        { name: "Git", level: 85 },
        { name: "GitHub", level: 85 },
        { name: "MySQL", level: 80 },
        { name: "VS Code", level: 90 },
        { name: "Jupyter Notebook", level: 90 },
        { name: "Google Colab", level: 88 }
      ]
    }
  ],
  experience: [
    {
      company: "Codec Technologies Pvt. Ltd.",
      role: "Data Science Intern",
      duration: "Aug 2025 – Sep 2025",
      type: "AICTE & ICAC Approved Program",
      points: [
        "Processed and analyzed datasets of 10,000+ records using Python and Pandas, building ML models that achieved 87% prediction accuracy.",
        "Performed feature engineering that improved model performance by 12%, under mentorship in a structured, project-based curriculum.",
        "Automated preprocessing workflows, cutting manual effort by 30%, and deployed the final project’s end-to-end ML workflow from data cleaning to evaluation."
      ],
      techStack: ["Python", "Pandas", "Machine Learning", "Feature Engineering", "Data Preprocessing"]
    }
  ],
  projects: [
    {
      name: "AI Chatbot in Telemedicine",
      techStack: ["Python", "ML", "NLP"],
      points: [
        "Trained an NLP intent-classification model on 5,000+ healthcare queries, achieving 91% classification accuracy across multiple medical intent categories.",
        "Integrated the trained model into a functional chatbot interface, demonstrating end-to-end deployment of an AI solution for a real-world healthcare use case."
      ],
      features: [
        "NLP intent-classification model trained on 5,000+ medical/healthcare queries",
        "91% classification accuracy across multiple medical categories",
        "End-to-end functional chatbot interface deployment"
      ],
      challenges: "Classifying overlapping medical symptoms and conversational intents accurately with limited training datasets.",
      solution: "Implemented robust text preprocessing, optimized tokenization and feature engineering, and utilized cross-validation to tune the intent classifier's hyperparameters, achieving 91% accuracy.",
      github: "https://github.com",
      liveDemo: "https://github.com",
      status: "Completed"
    },
    {
      name: "Smart Attendance System using Facial Recognition",
      techStack: ["OpenCV", "Machine Learning", "Flask", "SQL"],
      points: [
        "Built a real-time facial recognition attendance system using OpenCV and CNN-based face detection.",
        "Integrated the system with the college ERP via SQL, automating attendance logging.",
        "Achieved 40ms recognition latency, cutting manual attendance time by 40%."
      ],
      features: [
        "Real-time CNN-based facial recognition and face detection",
        "Direct SQL integration with college ERP system",
        "Automated instantaneous attendance logging",
        "40ms recognition latency with a 40% decrease in manual tracking time"
      ],
      challenges: "Handling real-time lighting variations and speed of identification to work effectively in a class setting.",
      solution: "Employed a lightweight CNN architecture for face detection, integrated optimized OpenCV image processing pipelines, and structured SQL indexes to log attendance within 40ms.",
      github: "https://github.com",
      liveDemo: "https://github.com",
      status: "Completed"
    }
  ],
  education: [
    {
      degree: "B.Tech in Computer Science and Engineering (AI & Data Science)",
      institution: "Jaypee University of Engineering and Technology",
      location: "Guna, MP",
      duration: "2023 – 2027",
      details: "Relevant Coursework: Data Structures & Algorithms, Machine Learning, Probability & Statistics, DBMS"
    }
  ],
  certifications: [
    {
      name: "Data Science Internship Certificate",
      organization: "Codec Technologies Pvt. Ltd. (AICTE & ICAC Approved)",
      date: "2025",
      credentialUrl: "https://github.com"
    }
  ],
  achievements: [
    {
      description: "Competed in 3 hackathons focused on AI and data-driven solution development, collaborating in cross-functional teams to design and present prototypes under tight deadlines."
    }
  ]
};
