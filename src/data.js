// All portfolio content lives here. Edit this file to update the site.

export const PROFILE = {
  name: 'Manjunath KB',
  short: 'MK',
  role: 'Frontend / Full Stack Developer',
  roles: ['React developer', 'UI/UX focused', 'AI & ML enthusiast', 'DevOps-aware'],
  location: 'Bengaluru, Karnataka',
  email: 'manjunathkb2910@gmail.com',
  phone: '+91 95911 62652',
  phoneRaw: '+919591162652',
  linkedin: 'https://www.linkedin.com/in/Manjunath-kb',
  linkedinLabel: 'linkedin.com/in/Manjunath-kb',
  resume: 'Manjunath_KB_Resume.pdf',
  intro:
    'B.E. in Artificial Intelligence & Machine Learning. I build responsive, user-friendly web interfaces with React, JavaScript, HTML and CSS, backed by DevOps and machine learning experience from IBM and Pragyan AI.',
};

export const STATS = [
  { value: 3, suffix: '', label: 'Roles across frontend, DevOps & ML' },
  { value: 97, suffix: '%', label: 'Accuracy on my sign-language model' },
  { value: 90, suffix: '%', label: 'Test accuracy, car price model' },
  { value: 7.9, suffix: '', label: 'CGPA at VTU', decimals: 1 },
];

export const JOBS = [
  {
    company: 'ZoltMoney',
    role: 'AI & Front-End Development',
    when: 'Dec 2025 – Dec 2026',
    summary: 'Building the web interfaces of a cross-border payments product.',
    points: [
      'Developed user-friendly front-end web interfaces with responsive layouts using HTML, CSS and JavaScript.',
      'Focused on UI/UX design so every page works well on phones, tablets and desktops.',
      'Explored AI tools for application development and rapid prototyping.',
      'Debugged issues and improved development workflows.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'UI/UX', 'AI tools'],
  },
  {
    company: 'IBM',
    role: 'DevOps Intern',
    when: 'Sep 2024 – Mar 2025',
    summary: 'Automating how web applications are built, shipped and run.',
    points: [
      'Worked with Jenkins, Git, GitLab, Docker and Kubernetes to streamline web application deployment and management.',
      'Practised automation, CI/CD pipelines and infrastructure as code.',
    ],
    stack: ['Jenkins', 'Git', 'GitLab', 'Docker', 'Kubernetes', 'CI/CD', 'IaC'],
  },
  {
    company: 'Pragyan AI',
    role: 'Machine Learning Intern',
    when: 'Oct 2023 – Nov 2023',
    summary: 'Turning historical vehicle data into price predictions.',
    points: [
      'Developed and trained a car price prediction model using historical data and key vehicle features.',
      'Optimised the model to reach 90% accuracy in testing.',
    ],
    stack: ['Python', 'Machine Learning', 'Pandas', 'NumPy'],
  },
];

export const PROJECTS = [
  {
    id: 'sign',
    title: 'Real-Time Sign Language Recognition',
    category: 'AI / ML',
    color: '#0d9488',
    icon: 'hand',
    metric: 'Up to 97% accuracy',
    blurb: 'A Flask web app that reads hand gestures through the camera and turns them into text and speech.',
    problem: 'People with hearing or speech impairments often can’t be understood by those who don’t know sign language.',
    approach: [
      'Tracked 21 hand landmarks per frame with MediaPipe.',
      'Trained gesture models with TensorFlow and processed video with OpenCV.',
      'Built a Flask web app showing the recognised text live on screen.',
      'Added speech output with pyttsx3.',
    ],
    result: 'Recognises ASL letters A–Z, numbers 1–10 and custom user-defined gestures with up to 97% accuracy.',
    stack: ['Python', 'Flask', 'MediaPipe', 'TensorFlow', 'OpenCV', 'pyttsx3'],
  },
  {
    id: 'car',
    title: 'Car Price Prediction',
    category: 'AI / ML',
    color: '#f97066',
    icon: 'car',
    metric: '90% test accuracy',
    blurb: 'A machine learning model that estimates a car’s price from its attributes, with a simple input module.',
    problem: 'Buyers and sellers struggle to judge a fair price for a used car.',
    approach: [
      'Explored and cleaned the data with NumPy, Pandas, Matplotlib and SciPy.',
      'Ran hypothesis tests to pick the features that matter.',
      'Compared and fine-tuned ML algorithms.',
      'Built a user-friendly module: enter car details, get an estimated price.',
    ],
    result: 'Reached 90% accuracy in testing (Pragyan AI internship).',
    stack: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'SciPy'],
  },
  {
    id: 'rental',
    title: 'Car Rental System',
    category: 'Database',
    color: '#1e3a5f',
    icon: 'db',
    metric: 'Full CRUD',
    blurb: 'A complete car rental management system built on MySQL.',
    problem: 'A rental business needs one reliable place for customers, cars, bookings and payments.',
    approach: [
      'Designed MySQL tables for customers, vehicles, reservations and payments.',
      'Implemented create, read, update and delete for every entity.',
      'Added backup and recovery to protect against accidental data loss.',
    ],
    result: 'A dependable database system with full CRUD and recovery (DBMS mini project).',
    stack: ['MySQL', 'SQL', 'DBMS', 'CRUD'],
  },
  {
    id: 'portfolio',
    title: 'This Portfolio',
    category: 'Web',
    color: '#334155',
    icon: 'code',
    metric: 'React + Vite',
    blurb: 'The site you are on: a fast, responsive React portfolio with animations and dark mode.',
    problem: 'I wanted one place that shows my work clearly on any device.',
    approach: [
      'Component-based React app built with Vite.',
      'Custom hooks for scroll reveal, active-section tracking and animated counters.',
      'Project filters, case-study modals, a command menu (Ctrl + K) and a validated contact form.',
      'Fully responsive, follows the device’s light or dark mode, respects reduced motion.',
    ],
    result: 'Loads fast, works on every screen size, and deploys free on GitHub Pages, Netlify or Vercel.',
    stack: ['React', 'Vite', 'JavaScript', 'CSS'],
  },
];

export const SKILLS = [
  { group: 'Frontend', icon: 'layout', items: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive design', 'UI/UX', 'Figma'] },
  { group: 'Languages', icon: 'code', items: ['Java', 'Python', 'JavaScript', 'SQL'] },
  { group: 'Backend & data', icon: 'db', items: ['Flask', 'Hibernate', 'MySQL', 'DBMS'] },
  { group: 'DevOps & cloud', icon: 'cloud', items: ['Git', 'GitLab', 'Jenkins', 'Docker', 'Kubernetes', 'CI/CD'] },
  { group: 'AI & ML', icon: 'brain', items: ['TensorFlow', 'OpenCV', 'MediaPipe', 'Pandas', 'NumPy', 'Claude AI'] },
  { group: 'Ways of working', icon: 'team', items: ['OOP', 'Design patterns', 'SDLC', 'Problem solving', 'Teamwork', 'Time management', 'Quick learning'] },
];

export const MARQUEE = ['React', 'JavaScript', 'HTML5', 'CSS3', 'Figma', 'Python', 'Java', 'Flask', 'MySQL', 'Git', 'Docker', 'Kubernetes', 'Jenkins', 'TensorFlow', 'OpenCV', 'MediaPipe'];

export const EDUCATION = {
  degree: 'B.E. in Artificial Intelligence & Machine Learning',
  school: 'Visvesvaraya Technological University',
  when: 'Dec 2021 – Jun 2025',
  cgpa: 7.9,
};

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
