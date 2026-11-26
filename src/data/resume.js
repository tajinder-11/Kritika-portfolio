const resume = {
  name: 'Kritika Sahota',
  tagline: 'Aspiring Full-Stack Developer',
  email: 'sahotakritika029@gmail.com',
  phone: '+91 8968815500',
  github: 'https://github.com/kritikasahota',
  about: [
    'Aspiring Full-Stack Developer with a strong foundation in JavaScript, Node.js, Express.js, React.js, and database management.',
    'Hands-on experience in developing full-stack web applications using MongoDB and Firebase.',
    'Familiar with RESTful API development, CRUD operations, authentication, and responsive web design.',
    'Passionate about building practical solutions, learning new technologies, and contributing to real-world software development projects.',
  ],
  skillGroups: [
    { group: 'Programming Languages', items: ['JavaScript', 'Core Java'] },
    { group: 'Backend', items: ['Node.js', 'Express.js', 'RESTful APIs'] },
    {
      group: 'Frontend',
      items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap', 'EJS'],
    },
    { group: 'Database', items: ['MySQL', 'MongoDB'] },
  ],
  education: [
    {
      school: 'Rayat Bahra Professional University',
      location: 'Hoshiarpur',
      period: '2023 – Present',
      degree: 'Information Technology',
    },
    {
      school: 'G.T.B Khalsa Sen. Sec. School',
      period: '2022 – 2023',
      degree: 'Class XII',
      score: '93.4%',
    },
    {
      school: 'Silver Oak International School',
      period: '2020 – 2021',
      degree: 'Class X',
      score: '74.6%',
    },
  ],
  projects: [
    {
      name: 'Wanderlust',
      subtitle: 'Travel Listing Web Application',
      status: 'Ongoing Project',
      technologies: [
        'EJS',
        'JavaScript',
        'Bootstrap',
        'Node.js',
        'Express.js',
        'MongoDB',
      ],
      highlights: [
        'Developing a full-stack travel listing platform with CRUD functionality to create, view, update, and delete property listings.',
        'Implementing user authentication and authorization including secure login, signup, and session management.',
        'Integrating the review and rating system with Mongoose schema validation and ownership-based authorization.',
      ],
    },
    {
      name: 'Smart Timetable Generator',
      subtitle: 'Web-based Timetable Application',
      technologies: ['React.js', 'Node.js', 'Firebase', 'CSS'],
      highlights: [
        'Developed a web-based application to automate timetable generation based on subjects, teachers, classrooms, and lecture schedules.',
        'Built an interactive and responsive user interface using React.js and CSS for managing timetable configurations.',
        'Implemented backend functionality using Node.js to process timetable inputs and generate optimized schedules.',
        'Integrated Firebase for data storage, user authentication, and real-time data management.',
        'Designed features for timetable viewing, schedule management, break allocation, and PDF export.',
      ],
    },
  ],
  certifications: [
    { name: 'HTML Basics Bootcamp', detail: 'Two-Day Certification' },
    { name: 'JavaScript', detail: 'FreeCodeCamp Course' },
  ],
};

export default resume;
