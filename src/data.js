export const profile = {
  name: 'Abinaya M',
  fullName: 'Abinaya Murugan',
  title: 'Backend-focused Full Stack Developer',
  roles: ['Node.js & NestJS developer', 'REST API designer', 'Couchbase & MySQL problem solver', 'React.js builder'],
  email: 'abimm1902@gmail.com',
  phone: '+91 75400 62410',
  phoneHref: '+917540062410',
  location: 'Chennai, India',
  intro:
    'I build secure, well-documented APIs and the interfaces on top of them, using Node.js, NestJS, TypeScript, React.js and Couchbase.',
  about: [
    'I’m a motivated software trainee with hands-on experience in full-stack development using HTML, CSS, JavaScript, React.js, Node.js, NestJS, TypeScript, Java, MySQL and Couchbase.',
    'I build scalable web applications, design RESTful APIs with JWT authentication and role-based access control, and integrate databases. Right now I’m building two end-to-end enterprise applications as a software trainee, with a strong foundation in database design, N1QL querying and Swagger documentation.',
  ],
  stats: [
    { value: 5, label: 'Projects built' },
    { value: 2, label: 'Production apps at K4 IT' },
    { value: 6, label: 'Certifications' },
    { value: 8.4, label: 'CGPA', decimals: 1 },
  ],
};

export const experience = [
  {
    role: 'Software Trainee – Node.js',
    org: 'K4 IT Services, Kandhanchavadi, Chennai',
    period: 'May 2026 – Aug 2026',
    points: [
      'Worked in a backend team building two production applications, a Budget Management System and a Clinic Management System, with Node.js, NestJS, TypeScript and Couchbase.',
      'Designed and implemented RESTful APIs with layered business validations for budgets, expenses, approvals and department-level reporting.',
      'Wrote and optimized Couchbase N1QL queries, including aggregations and multi-document transactions, for real-time reporting.',
      'Implemented JWT authentication and role-based access control (RBAC) to secure API endpoints across both applications.',
      'Documented all APIs with Swagger to support handoff, testing and cross-team collaboration.',
    ],
  },
  {
    role: 'SDLC Intern',
    org: 'Syscorp Technology, Puducherry',
    period: 'Jun 2023 – Jul 2023',
    points: [
      'Gained exposure to the full software development lifecycle, including requirement analysis, design documentation and testing practices.',
    ],
  },
];

export const projects = [
  {
    title: 'Budget Management System',
    year: '2026',
    points: [
      'Built a full budget management application covering employees, departments, budgets, expenses, approvals and reporting.',
      'Implemented role-based access control and multi-level approval workflows with business-rule validation.',
      'Used Couchbase N1QL aggregation queries to power department- and budget-level financial reports.',
      'Documented all endpoints in Swagger for internal QA and integration testing.',
    ],
    stack: ['NestJS', 'Node.js', 'TypeScript', 'Couchbase', 'JWT', 'Swagger'],
  },
  {
    title: 'Clinic Management System',
    year: '2026',
    points: [
      'Developed a backend system to securely manage doctors, patients, appointments and time-slot scheduling through RESTful APIs.',
      'Implemented conflict-free appointment scheduling and automated email notifications with Nodemailer.',
      'Applied JWT authentication to protect patient and appointment data across all API routes.',
    ],
    stack: ['NestJS', 'TypeScript', 'Couchbase', 'JWT', 'Nodemailer'],
  },
  {
    title: 'Forensic Evidence Management System',
    year: '2025',
    points: [
      'Built a blockchain-based evidence storage system using Ethereum and Solidity for tamper-proof, chain-of-custody data management.',
      'Implemented authentication and role-based access control to restrict evidence handling to authorized personnel.',
      'Integrated a Flask/Python service with MySQL to support data operations alongside the blockchain layer.',
    ],
    stack: ['React.js', 'Java', 'Spring Boot', 'MySQL', 'Solidity', 'Python', 'Flask', 'HTML5', 'CSS'],
  },
  {
    title: 'Message Scheduling System',
    year: '',
    points: ['Developed a backend service to schedule and process messages using NestJS and Node.js.'],
    stack: ['NestJS', 'Node.js'],
  },
  {
    title: 'School Management System',
    year: '',
    points: ['Developed a system to manage students, teachers, classes and subjects using NestJS and Node.js.'],
    stack: ['NestJS', 'Node.js'],
  },
];

export const projectFilters = ['All', 'NestJS', 'Couchbase', 'JWT', 'React.js', 'Java', 'MySQL'];

export const skills = [
  { group: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'SQL', 'HTML5', 'CSS3'] },
  { group: 'Frameworks & libraries', items: ['Node.js', 'Express.js', 'NestJS', 'React.js', 'Spring Boot'] },
  { group: 'Databases', items: ['MySQL', 'MongoDB', 'Couchbase', 'Redis'] },
  { group: 'Tools & practices', items: ['Git', 'GitHub', 'Docker', 'Swagger', 'REST API design', 'JWT authentication'] },
];

export const education = [
  { title: 'B.E. Computer Science and Engineering', place: 'St. Anne’s College of Engineering and Technology, Cuddalore', meta: 'CGPA 8.4 · 2025' },
  { title: 'HSC', place: 'ASGG Hr. Sec. School, Thirukovilur', meta: '86% · 2021' },
  { title: 'SSLC', place: 'Govt. High School, Mudhalur, Thirukovilur', meta: '84% · 2019' },
];

export const certifications = [
  { name: 'Software Trainee – Node.js Development', by: 'K4 IT Services', year: '2026' },
  { name: 'Java Full Stack Development', by: 'Qspiders', year: '2026' },
  { name: 'Web Developer', by: 'TN Skill Development Corporation', year: '2025' },
  { name: 'Python Programming', by: 'GUVI', year: '2024' },
  { name: 'Foundations of AI & ML', by: 'GUVI', year: '2023' },
  { name: 'Fundamentals of Generative AI', by: 'GUVI', year: '' },
];
