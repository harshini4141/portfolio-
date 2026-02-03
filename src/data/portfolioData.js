// Import project images
import ImageRecognizationImg from './Images/ImageRecognization.jpeg'
import ImageRecognizationChatbotImg from './Images/ImageRecognizationchatbot.jpeg'
import EchoverseHomeImg from './Images/EchoverseHome.jpeg'
import EchoverseAdminImg from './Images/EchoverseAdmin.png'
import EchoverseContentImg from './Images/EchoversecContent.png'
import EchoverseHistoryImg from './Images/EchoverseHistory.png'

// Import certificate images
import CertificateEdunetImg from './Images/CertificateEdunet.jpeg'
import CertificateNasscomImg from './Images/CertificateNasscom.jpeg'
import CertificatePrepinstaPythonImg from './Images/CertificatePrepinstaPython.jpeg'
import CertificatePrepinstaSqlImg from './Images/CertificatePrepinstaSql.jpeg'
import CertificateIBMImg from './Images/CertificateIBM Career Management Essentials.jpeg'

// Import extracurricular images
import HackathonImg from './Images/Hachathonimage.png'

export const portfolioData = {
  about: {
    objective:
      "Aspiring Computer Science professional with a strong foundation in AI, Python programming, and web development. Passionate about leveraging artificial intelligence and prompt engineering to solve real-world problems. Seeking opportunities to apply my technical skills and continue growing in a dynamic, innovation-driven environment.",
    education: [
      {
        icon: "🎓",
        title: "Bachelor of Technology in Computer Science",
        subtitle: "Teegala Krishna  Reddy Engineering College",
        date: "2022 - 2026",
        cgpa: "8.81",
        description: "Pursuing B.Tech in Computer Science with focus on AI and software development.",
      },
      {
        icon: "📚",
        title: "Intermediate (MPC)",
        subtitle: "Sri Gayatri Junior College",
        date: "2020 - 2022",
        percentage: "84.0%",
        description: "Mathematics, Physics, and Chemistry with strong academic performance.",
      },
      {
        icon: "🏫",
        title: "SSC",
        subtitle: "Vignan High School",
        date: "2019 - 2020",
        cgpa: "10.0",
        description: "Completed secondary education with excellent grades.",
      },
    ],
  },

  skills: [
    {
      category: "Programming Languages",
      icon: "💻",
      items: [
        { name: "Python", level: 85 },
        { name: "C", level: 75 },
      ],
    },
    {
      category: "Database",
      icon: "🗄️",
      items: [
        { name: "SQL", level: 70 },
      ],
    },
    {
      category: "AI & Prompt Engineering",
      icon: "🤖",
      items: [
        { name: "Prompt Engineering", level: 90 },
        { name: "LLM Prompt Design", level: 85 },
        { name: "Chain of Thought", level: 80 },
        { name: "ReAct Prompting", level: 80 },
      ],
    },
    {
      category: "Web Technologies",
      icon: "🌐",
      items: [
        { name: "HTML", level: 85 },
        { name: "CSS", level: 80 },
      ],
    },
    {
      category: "Tools",
      icon: "🛠️",
      items: [
        { name: "GitHub", level: 80 },
        { name: "Cursor AI", level: 85 },
        { name: "Claude AI", level: 90 },
        { name: "GitHub Copilot", level: 85 },
      ],
    },
    {
      category: "Soft Skills",
      icon: "🎯",
      items: [
        { name: "Communication", level: 85 },
        { name: "Leadership", level: 80 },
        { name: "Time Management", level: 85 },
      ],
    },
  ],

  projects: [
    {
      title: "Conversational Image Recognition Chatbot",
      icon: "🤖",
      tech: ["Python", "OpenCV", "CNN", "NLP", "Flask", "Streamlit"],
      description:
        "AI chatbot that answers user queries about uploaded images using image recognition and natural language processing.",
      fullDescription:
        "An intelligent chatbot system that combines computer vision and natural language processing to analyze images and respond to user queries about them. The system uses Convolutional Neural Networks for image recognition and NLP techniques to understand and generate natural responses to user questions.",
      features: [
        "Image upload and real-time analysis",
        "Natural language query processing",
        "CNN-based image recognition",
        "Interactive chat interface using Streamlit",
        "Flask backend for API handling",
        "Support for multiple image formats",
      ],
      images: [ImageRecognizationImg, ImageRecognizationChatbotImg],
      github: "https://github.com/harshini4141/Ai-Image-recog-chatBot",
    },
    {
      title: "EchoVerse",
      icon: "🎧",
      tech: ["React", "Node.js", "MySQL", "IBM Granite AI"],
      description:
        "AI web application that converts text into audiobooks for accessibility.",
      fullDescription:
        "EchoVerse is an innovative web application that leverages IBM Granite AI to convert written text into high-quality audiobooks. The platform aims to improve accessibility for visually impaired users and provide a convenient way for anyone to consume written content through audio.",
      features: [
        "Text-to-speech conversion using IBM Granite AI",
        "User-friendly React frontend",
        "Node.js backend with RESTful APIs",
        "MySQL database for user management",
        "Multiple voice options and languages",
        "Bookmarking and progress tracking",
        "Responsive design for all devices",
      ],
      images: [EchoverseHomeImg, EchoverseAdminImg, EchoverseContentImg, EchoverseHistoryImg],
      github: "https://github.com/harshini4141/Echo_Verse-",
    },
  ],

  experience: [
    {
      icon: "💼",
      title: "Python Developer Intern",
      subtitle: "Dabler Company",
      date: "Jan 2026 – Present",
      points: [
        "Developing Python automation scripts to streamline business processes",
        "Optimizing SQL queries for improved database performance",
        "Implementing prompt engineering techniques for AI workflows",
        "Supporting AI-driven initiatives and model integration",
        "Debugging and testing Python applications",
        "Collaborating with cross-functional teams on various projects",
      ],
    },
  ],

  certifications: [
    {
      name: "EY GDS & AICTE Next Gen Employability Program",
      issuer: "EY & AICTE",
      image: CertificateEdunetImg,
    },
    {
      name: "NASSCOM IT-ITES STEM Certification",
      issuer: "NASSCOM",
      image: CertificateNasscomImg,
    },
    {
      name: "PrepInsta Python Certification",
      issuer: "PrepInsta",
      image: CertificatePrepinstaPythonImg,
    },
    {
      name: "PrepInsta SQL Certification",
      issuer: "PrepInsta",
      image: CertificatePrepinstaSqlImg,
    },
    {
      name: "IBM Career Management Essentials",
      issuer: "IBM",
      image: CertificateIBMImg,
    },
  ],

  extracurricular: [
    {
      icon: "🏆",
      title: "Runner-up, CognitiveX-Smart intenz-Hackathon",
      subtitle: "Hackathon Achievement",
      date: "2025",
      description: "Secured runner-up position in the CognitiveX-Smart intenz-Hackathon, demonstrating exceptional problem-solving skills and innovative thinking.",
      image: HackathonImg,
    },
  ],

  contact: {
    email: "nitturiharshini@gmail.com",
    linkedin: "https://www.linkedin.com/in/harshini-nitturi/",
    github: "https://github.com/harshini4141",
    hackerrank: "https://www.hackerrank.com/profile/nitturiharshini",
  },
}
