import { UserProfile } from './types';

export const USER_DATA: UserProfile = {
  name: "Zeeshan Ahmed",
  profession: "Full Stack Engineer",
  bio: "Hello! I'm Zeeshan, a Full Stack Engineer from Pakistan building high-performance web solutions. I specialize in MERN stack and cloud architecture, turning complex problems into elegant, scalable code.",
  email: "zeeshan.dev@example.pk",
  phone: "+92 321 9876543",
  location: "Lahore, Pakistan",
  // New avatar image for Zeeshan
  avatarUrl: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=400&auto=format&fit=crop", 
  socials: [
    { platform: 'LinkedIn', url: 'https://linkedin.com' },
    { platform: 'GitHub', url: 'https://github.com' },
    { platform: 'Twitter', url: 'https://twitter.com' }
  ],
  education: [
    {
      degree: "BS Software Engineering",
      institution: "COMSATS University Islamabad, Lahore Campus",
      year: "2019 - 2023"
    },
    {
      degree: "Cloud Architect Associate",
      institution: "AWS Certification",
      year: "2024"
    }
  ],
  skills: [
    { name: "JavaScript (ES6+)" },
    { name: "Node.js" },
    { name: "React.js" },
    { name: "MongoDB" },
    { name: "AWS" },
    { name: "Docker" },
    { name: "Tailwind CSS" },
    { name: "Next.js" }
  ],
  hobbies: [
    "Cricket",
    "Open Source Contributing",
    "Tech Podcasting",
    "Gaming",
    "Urdu Poetry"
  ]
};