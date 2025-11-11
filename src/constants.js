// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
// import cLogo from './assets/tech_logo/c.png';
// import cppLogo from './assets/tech_logo/cpp.png';
// import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
// import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
// import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import image_1 from './assets/Project_logo/0.png'
import image_2 from './assets/Project_logo/1.png'
import image_3 from './assets/Project_logo/2.png'
import image_6 from './assets/Project_logo/6.png'
import image_4 from './assets/Project_logo/3.png'
import image_5 from './assets/Project_logo/4.png'

// Experience Section Logo's
import spi from './assets/work_logo/spi.png'


// Education Section Logo's
import aktu from './assets/education_logo/logo.png'
import br from './assets/education_logo/images.jpg'
import sd from './assets/education_logo/logo1.png'


// Project Section Logo's
// import githubdetLogo from './assets/work_logo/github_det.png';



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: spi,
      role: "ML & DS Engineer",
      company: "Softpro India",
      date: "July 2024 - August 2024",
      desc: "Designed and implemented a user-friendly interface (UI) tailored to streamline interaction with an AI and machine learning (ML) system. The UI seamlessly integrates core functionalities, allowing users to intuitively access predictive analytics, data visualizations, and model insights.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Tailwind CSS",
        "MongoDb",
        "Pyhton",
        "Machiene Learning",
        "Data Science",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: aktu,
      school: "Dr. Abdul Kalam Technical Unversity",
      date: "Sept 2021 - July 2025",
      grade: "7 CGPA",
      desc: "I completed my Bachelor's degree in Computer Science (B-Tech) from AKTU Lucknow. During my time at College, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at College has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Bachelor's Of Technology - B-Tech",
    },
    {
      id: 1,
      img: br,
      school: "B.R. International Senior Secondary School, Hapur",
      date: "Apr 2018 - March 2019",
      grade: "75%",
      desc: "I completed my class 12 education from B.R. International Senior Secondary School,Hapur , under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "CBSE(XII) - PCM with Computer Science",
    },
    {
      id: 2,
      img: sd,
      school: "S.D. Public School,Muzzafarnagar",
      date: "Apr 2016 - March 2017",
      grade: "60%",
      desc: "I completed my class 10 education from S.D. Public School,Muzzafarnagar, under the CBSE board, where I studied Science with Computer.",
      degree: "CBSE(X), Science with Computer Application",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Realtime Chat App",
      description:
        "The Realtime Chat App is a modern messaging platform designed for seamless, low-latency communication across web and mobile devices. Built with scalable architecture and secure protocols, it enables users to exchange messages, media, and notifications in real time.",
      image: image_1,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API","socket.io","MangooseDb","Nodejs"],
      github: "https://github.com/vivekdevlope/Fullstack-chat-app",
      webapp: "https://fullstack-chat-app-19.onrender.com",
    },
    {
      id: 1,
      title: "Ai-online-Learning-platform",
      description:
        "The AI Online Learning Platform is a next-generation educational ecosystem that leverages artificial intelligence to deliver personalized, adaptive, and engaging learning experiences. Designed for learners, educators, and institutions, it transforms traditional e-learning into a dynamic, data-driven journey.",
      image: image_2,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API","Next.js","Drizzle ORM","Typescript","Ai Models","Clerk","RDBMS"],
      github: "https://github.com/vivekdevlope/Ai-online-Learning-platform",
      webapp: "https://ai-online-learning-platform-nu.vercel.app/",
    },
    {
      id: 2,
      title: "Apple-website-clone",
      description:
        "The Apple Website Clone is a high-fidelity replica of Apple’s official site, built to showcase advanced frontend skills, responsive design, and smooth user interactions. It mirrors the sleek aesthetics, layout precision, and dynamic behavior of Apple’s homepage and product pages.",
      image: image_3,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/vivekdevlope/Apple-site-clone",
      webapp: "https://fullstack-chat-app-19.onrender.com",
    },
    {
      id: 3,
      title: "BNMC College App",
      description:
        "The BNMC College App is a comprehensive digital solution designed to streamline academic workflows, enhance student engagement, and modernize campus communication. Built for the BNMC community, it integrates essential features for students, faculty, and administrators into a single, intuitive platform.",
      image: image_4,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/vivekdevlope/BNMC",
      webapp: "https://bnmc.vercel.app/",
    },
    {
      id: 4,
      title: "Btechwala",
      description:
        'online study site. develop for real client. its a real-world-project',
      image: image_5,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API","MangooseDb","Nodejs"],
      github: "not provided",
      webapp: "https://btechwala.in/",
    },
    {
      id: 5,
      title: "RR-Sample",
      description:
        "The Rolls-Royce Clone App is a high-end replica of the iconic automotive brand’s digital experience, crafted to mirror its elegance, sophistication, and attention to detail. This project demonstrates mastery in responsive design, smooth animations, and brand-consistent UI/UX.",
      image: image_6,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/vivekdevlope/Roll-R-Sample",
      webapp: "https://roll-r-sample.vercel.app/",
    },
  ];  