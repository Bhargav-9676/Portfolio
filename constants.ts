import type { SkillCategory, Project, TimelineEvent, Certification, Achievement } from './types';
import { PythonIcon, DatabaseIcon, ChartBarIcon, CodeBracketIcon, CpuChipIcon, UsersIcon } from './components/Icons';

// FIX: Corrected object structure by placing socials inside and adding a missing comma.
export const PERSONAL_INFO = {
  name: "Yellanki Bhargav Sai",
  tagline: "Data Science Enthusiast | Future AI Innovator",
  bio: "Final-year Data Science student with internship experience at Infosys Springboard, recognized as Best Intern Awardee.",
  about: "Hello! I’m Yellanki Bhargav Sai, a final-year Data Science student at Sri Indu Institute of Engineering and Technology with hands-on experience in Data Science and Sports Analytics through my internships at Infosys Springboard, where I was honored as the Best Intern Awardee. My technical skill set includes Python, MySQL, Excel, Tableau, Machine Learning, Data Analysis, Data Cleaning, and Problem Solving, supported by strong communication and teamwork abilities. I’m passionate about analyzing real-world problems, simplifying complex data into clear insights, and contributing to the growth of the AI-driven future. My career vision is to work in Data Science and AI roles where I can innovate, learn, and deliver solutions that make a meaningful impact.",
  email: "bhargavsaiyellanki@gmail.com",
  location: "Hyderabad, Telangana",
  profileImage: "https://media.licdn.com/dms/image/v2/D5603AQGqlsV_aVkdQQ/profile-displayphoto-scale_400_400/B56ZkS5a.8HIAg-/0/1756958667432?e=1760572800&v=beta&t=GfePYTi7E4vh_jrnhzyxI43L8O5d8pQsYU7u_afpRoM",
  socials: {
    linkedin: "https://www.linkedin.com/in/yellanki-bhargav-sai-100441271?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BbGYskLXgRJeim03dTGzjgA%3D%3D",
    github: "https://github.com/Bhargav-9676",
    kaggle: "https://www.kaggle.com/bhargavsaiyellanki",
  },
};

// FIX: Merged two declarations of SKILLS, fixed syntax errors, and structured it logically.
export const SKILLS: SkillCategory[] = [
  {
    title: "Programming & Cloud",
    skills: [
      { name: "Python", icon: PythonIcon },
      { name: "MySQL", icon: DatabaseIcon },
    ],
  },
  {
    title: "Data Analysis & BI",
    skills: [
      { name: "Excel", icon: ChartBarIcon },
      { name: "Tableau", icon: ChartBarIcon },
      { name: "Data Analysis", icon: ChartBarIcon },
      { name: "Data Cleaning", icon: DatabaseIcon },
    ]
  },
  {
    title: "Machine Learning & Core CS",
    skills: [
      { name: "Machine Learning", icon: CpuChipIcon },
      { name: "Data Structures", icon: CodeBracketIcon },
      { name: "Problem Solving", icon: CpuChipIcon },
    ],
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Communication", icon: UsersIcon },
      { name: "Teamwork", icon: UsersIcon },
    ]
  }
];

// FIX: Corrected the structure of PROJECTS to match the Project type.
export const PROJECTS: Project[] = [
  {
    title: "AI-powered E-commerce Optimal Pricing",
    description: "A Streamlit application that predicts optimal product prices using an XGBoost model. It features competitor pricing insights and market demand analysis to help businesses maximize revenue and stay competitive.",
    imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=600&auto=format&fit=crop",
    tags: ["Streamlit", "XGBoost", "Python", "Data Science"],
    githubUrl: "https://github.com/Bhargav-9676/AI-powered-e-commerce-optimal-pricing",
  },
  {
    title: "Cricket Dismissal Analytics",
    description: "Analyzed 19 dismissals of Michael Atherton by Glenn McGrath using Kinovea for video breakdown. Processed ball-by-ball data in Excel to extract KPIs and designed compelling Tableau visualizations to present technical, tactical, and psychological insights.",
    imageUrl: "https://www.sportsboom.com/_next/image?url=https%3A%2F%2Fassets.sportsboom.com%2FGetty_Images_1247348876_807c2f9fcb.jpg&w=3840&q=75",
    tags: ["Sports Analytics", "Tableau", "Kinovea", "Excel", "Data Visualization"],
    
  }
];

export const EXPERIENCE: TimelineEvent[] = [
  {
    title: "Data Science Intern",
    institution: "Infosys Springboard",
    period: "Feb 2025 – Apr 2025",
    description: "Developed a dynamic pricing model achieving 96% accuracy. Integrated OpenAI's GPT API for automated competitor analysis and deployed the solution as an interactive web app using Streamlit.",
  },
  {
    title: "Sports Analytics Intern",
    institution: "Infosys Springboard & Collearn",
    period: "Jan 2025 – Mar 2025",
    description: "Conducted in-depth player and team performance analysis using Excel and Tableau. Built insightful dashboards to visualize key metrics and utilized Kinovea for detailed video analysis.",
  },
];

// FIX: Removed duplicate description properties from objects.
export const EDUCATION: TimelineEvent[] = [
  {
    title: "B.Tech in CSE (Data Science)",
    institution: "Sri Indu Institute of Engineering and Technology",
    period: "Ongoing",
    grade: "CGPA: 8.4/10",
    description: "Pursuing a specialized degree in Computer Science and Engineering with a focus on Data Science, gaining a strong foundation in algorithms, machine learning, and data analysis.",
  },
  {
    title: "MPC",
    institution: "Resonance Junior College, Khammam",
    period: "Completed",
    grade: "CGPA: 7.3/10",
    description: "Completed intermediate education with a focus on Mathematics, Physics, and Chemistry.",
  },
  {
    title: "SSC",
    institution: "Wonder Kids High School, Khammam",
    period: "Completed",
    grade: "CGPA: 9.7/10",
    description: "Completed secondary school education with high distinction.",
  },
];

export const CERTIFICATIONS: Certification[] = [
    { 
        name: "Data Analytics with Python", 
        issuer: "NPTEL (IIT ROORKEE)",
        period: "Certificate December 2023",
        skills: ["Statistics", "Python", "Machine Learning"]
    },
    { 
        name: "Data Analytics And Visualization Job Simulation", 
        issuer: "Infosys Springboard",
        period: "July 2024 - September 2024",
        skills: ["Data Analytics", "Power BI"]
    },
];

export const ACHIEVEMENTS: Achievement[] = [
    { 
        icon: '🏆', 
        title: 'Best Intern Awardee', 
        issuer: 'Infosys Springboard',
        // IMPORTANT: Replace this with the actual URL to your LinkedIn post.
        postUrl: 'https://www.linkedin.com/posts/yellanki-bhargav-sai-100441271_infosysspringboard-bestintern-infosyssummit2025-activity-7364332955411902465-5EkL?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEJzS1ABEspwchMbJtW2lfIw4fXEhH1cI6k', 
        postContent: [
            "I'm thrilled and honored to share that I've been recognized as the Best Intern Awardee for my work at Infosys Springboard!",
            "During my internship, I had the incredible opportunity to develop Conducted in-depth player and team performance analysis using Excel and Tableau. Built insightful dashboards to visualize key metrics and utilized Kinovea for detailed video analysis. It was a challenging yet immensely rewarding experience.",
            "A huge thank you to my mentors and the entire team for their guidance and support. This achievement wouldn't have been possible without them. Excited for what's next in the world of Data Science and AI!"
        ]
    },
];

// FIX: Corrected malformed object in the array.
export const NAV_LINKS = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
];