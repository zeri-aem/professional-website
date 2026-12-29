import professionalWebsite from "../assets/projects/professional/1.png";
import professionalWebsite2 from "../assets/projects/professional/2.png";
import professionalWebsite3 from "../assets/projects/professional/3.png";
import professionalWebsite4 from "../assets/projects/professional/4.png";
import professionalWebsite5 from "../assets/projects/professional/5.png";
import littleLemon from "../assets/projects/littlelemon/1.png";
import littleLemon2 from "../assets/projects/littlelemon/2.png";
import littleLemon3 from "../assets/projects/littlelemon/3.png";
import spokenImage from "../assets/spoken.jpg";
import philiriImage from "../assets/philiri.png";
import smartCalculatorImage from "../assets/smart_calculator.png";
import freqTableImage from "../assets/freq_table.png";
import checkMeImage from "../assets/checkme.png";
import trafficImage from "../assets/traffic_lights.png";

export const projects = [
  {
    id: 1,
    authors: ["Zeri Aaron E. Malacas"],
    title: "Professional Website",
    overview:
      "A personalized website for showcasing my skills, experience, work and providing information about me",
    description: `A personalized and responsive portfolio website designed to showcase my technical skills, professional experience, projects, 
      and accomplishments. It provides visitors with an overview of my background, expertise, and work while highlighting my journey 
      as an aspiring software developer and electronics engineer through a clean, modern, and interactive interface.`,
    category: "Frontend Development",
    image: professionalWebsite,
    gallery: [
      professionalWebsite2,
      professionalWebsite3,
      professionalWebsite4,
      professionalWebsite5,
    ],
    tech: [
      "React",
      "HTML",
      "TailwindCSS",
      "TypeScript",
      "React Router",
      "React Hook Form",
      "Zustand",
      "Zod",
      "Jest",
      "EmailJS",
      "Git",
      "GitHub",
    ],
    features: [
      "Light and Dark Mode",
      "Email Functionality Injected",
      "Modern and Minimalist Sleek Design",
    ],
    github: "https://github.com/zeri-aem/professional-website",
    year: 2026,
    difficulty: 6,
    cas: [
      {
        id: 1,
        challenge: "Implementing dark/light mode consistently",
        solution:
          "Used Zustand and reusable components to manage and apply theme states across the website.",
      },
      {
        id: 2,
        challenge: "Maintaining form validation",
        solution:
          "Used React Hook Form and Zod to create structured and reliable form validation.",
      },
      {
        id: 3,
        challenge: "Managing multiple pages and navigation",
        solution:
          "Used React Router to organize routes and provide smooth navigation.",
      },
    ],
    outcome:
      "Successfully developed and deployed a responsive, user-friendly portfolio website featuring a modern and interactive interface. The website presents my professional background, technical skills, work experience, and projects while providing visitors with an accessible way to explore my work and get in touch.",
  },
  {
    id: 2,
    authors: ["Zeri Aaron E. Malacas"],
    title: "Little Lemon Restaurant Website",
    overview:
      "A website dedicated for the completing the project in the Meta Frontend Development Professional Certificate",
    description: `A website developed as part of the Meta Front-End Developer Professional Certificate, demonstrating my understanding of 
      modern front-end development concepts and practices. It showcases the skills acquired throughout the program, including 
      React development, responsive UI design, component-based architecture, and interactive web functionality.`,
    category: "Frontend Development",
    image: littleLemon,
    gallery: [littleLemon2, littleLemon3],
    tech: [
      "React",
      "Figma",
      "React Router",
      "Yup",
      "Zod",
      "Formik",
      "Redux",
      "Jest",
      "Git",
      "GitHub",
    ],
    features: [
      "Responsive User Interface",
      "Interactive Navigation",
      "Form Handling and Validation",
    ],
    github: "https://github.com/zeriaaron/little-lemon-website",
    year: 2025,
    difficulty: 3,
    cas: [
      {
        id: 1,
        challenge: "Designing the interface from a Figma prototype",
        solution:
          "Translated the design into reusable React components while maintaining consistency.",
      },
      {
        id: 2,
        challenge: "Validating the reservation form",
        solution:
          "Used Formik and Yup/Zod to handle form state and validation.",
      },
      {
        id: 3,
        challenge: "Managing application state",
        solution: "Used Redux to organize and manage shared application data.",
      },
    ],
    outcome:
      "Successfully developed a fully functional and responsive restaurant website featuring an intuitive user interface, seamless navigation, and interactive components. Implemented modern React development practices, including client-side routing, form handling, and state management, to deliver a smooth and engaging user experience across different devices.",
  },
  {
    id: 3,
    authors: [
      "Zeri Aaron E. Malacas",
      "Maria Patricia M. Pasco",
      "Michael L. Marasigan",
    ],
    title: "Spoken",
    overview:
      "Filipino sign language translator utilizing Computer Vision and Hand Landmark Detection for Deaf and Mute Individuals",
    description: `A Filipino Sign Language (FSL) Translator developed to help bridge communication barriers between deaf and 
    hard-of-hearing individuals and non-sign language users. The project utilizes computer vision, hand landmark detection, 
    and machine learning to recognize and interpret static and dynamic hand gestures, translating them into 
    readable text to support more accessible and inclusive communication.`,
    category: "Artificial Intelligence",
    image: spokenImage,
    gallery: [],
    tech: [
      "Python",
      "MediaPipe",
      "LSTM",
      "TensorFlow",
      "Keras",
      "OpenCV",
      "Tkinter",
    ],
    features: [
      "Real-Time Hand Gesture Detection",
      "Static and Dynamic Sign Recognition",
      "Gesture-to-Text Translation",
      "Text-to-Speech Conversion",
    ],
    github: "https://github.com/zeriaaron/Spoken",
    year: 2024,
    difficulty: 1,
    cas: [
      {
        id: 1,
        challenge: "Accurately detecting hand movements",
        solution:
          "Used MediaPipe to extract consistent 21-point hand landmarks.",
      },
      {
        id: 2,
        challenge: "Recognizing gestures across different movements",
        solution: "Used LSTM to analyze sequences of hand landmarks over time.",
      },
      {
        id: 3,
        challenge: "Integrating real-time detection",
        solution:
          "Combined OpenCV, MediaPipe, and TensorFlow into a desktop GUI for real-time gesture recognition.",
      },
    ],
    outcome:
      "Successfully developed a computer vision-based Filipino Sign Language translator that detects hand landmarks and accurately classifies static and dynamic gestures into corresponding text. Integrated machine learning and real-time gesture recognition to provide an accessible communication tool, helping bridge communication gaps between the deaf community and non-sign language users.",
  },
  {
    id: 4,
    authors: ["Zeri Aaron E. Malacas"],
    title: "Philippine Informal Reading Inventory",
    overview:
      "An app that automates the calculation of students' informal reading inventory in Mamatid Elementary School",
    description: `An application developed to automate the calculation and assessment of students' Informal Reading Inventory (IRI) 
      results at Mamatid Elementary School. It streamlines the evaluation process by reducing manual calculations, 
      improving accuracy, and helping teachers efficiently assess students' reading proficiency and monitor their learning progress.`,
    category: "Data Automation",
    image: philiriImage,
    gallery: [],
    tech: ["Excel VBA"],
    features: [
      "Automated Score Calculation",
      "Reading Proficiency Classification",
      "Student Assessment Management",
    ],
    github: "",
    year: 2023,
    difficulty: 5,
    cas: [
      {
        id: 1,
        challenge: "Automating complex calculations",
        solution:
          "Developed Excel VBA functions to automatically process assessment scores.",
      },
      {
        id: 2,
        challenge: "Handling multiple student records",
        solution:
          "Structured the workbook to efficiently process and organize student data.",
      },
      {
        id: 3,
        challenge: "Reducing manual errors",
        solution:
          "Added automated calculations and standardized input processes.",
      },
    ],
    outcome:
      "Successfully developed an automated reading inventory application that streamlines the calculation and classification of students' reading proficiency levels. Reduced manual computation, minimized potential errors, and improved the efficiency and consistency of assessment results, enabling teachers to evaluate student performance more quickly and effectively.",
  },
  {
    id: 5,
    authors: ["Zeri Aaron E. Malacas"],
    title: "Smart Calculator",
    overview:
      "A smart calculator application that extends its funcionality on an advanced and complex mathematical operations.",
    description: `A smart calculator application designed to go beyond basic arithmetic by supporting advanced and complex mathematical operations. 
      It provides a user-friendly interface for performing a wide range of calculations, making mathematical problem-solving more convenient, 
      efficient, and accessible.`,
    category: "Software Development & Mathematics",
    image: smartCalculatorImage,
    gallery: [],
    tech: ["MATLAB"],
    features: [
      "Advanced Mathematical Operations",
      "Interactive User Interface",
      "Real-Time Calculation Results",
    ],
    github: "https://github.com/zeriaaron/Smart-Calculator",
    year: 2022,
    difficulty: 2,
    cas: [
      {
        id: 1,
        challenge: "Implementing complex mathematical operations",
        solution:
          "Developed and tested individual mathematical functions before integrating them.",
      },
      {
        id: 2,
        challenge: "Handling different user inputs",
        solution:
          "Added input validation and error handling to prevent invalid calculations.",
      },
      {
        id: 3,
        challenge: "Creating an intuitive interface",
        solution:
          "Organized mathematical functions into a structured GUI for easier navigation.",
      },
    ],
    outcome:
      "Successfully developed an advanced MATLAB-based calculator capable of handling complex mathematical operations through an intuitive graphical user interface. Integrated various computational functions to simplify mathematical problem-solving, improve calculation efficiency, and provide a user-friendly experience for performing advanced computations.",
  },
  {
    id: 6,
    authors: ["Zeri Aaron E. Malacas"],
    title: "Frequency Distribution Table",
    overview:
      "An app with graphical user interface that provides beautiful views and graphs of the complete information of the chart.",
    description: `A graphical user interface (GUI) application designed to present comprehensive chart information through visually appealing graphs 
      and interactive data visualizations. It transforms raw data into clear and organized visual representations, making it easier to explore 
      trends, interpret information, and gain meaningful insights from the displayed data.`,
    category: "Software Development & Mathematics",
    image: freqTableImage,
    gallery: [],
    tech: ["MATLAB"],
    features: [
      "Automated Frequency Distribution",
      "Graphical Data Visualization",
      "Interactive GUI",
    ],
    github: "https://github.com/zeriaaron/Frequency-Distribution-Table-GUI",
    year: 2022,
    difficulty: 7,
    cas: [
      {
        id: 1,
        challenge: "Calculating statistical values accurately",
        solution:
          "Implemented automated formulas for frequency, class intervals, and related statistics.",
      },
      {
        id: 2,
        challenge: "Generating graphs dynamically",
        solution:
          "Connected processed data to MATLAB's plotting functions to automatically visualize results.",
      },
      {
        id: 3,
        challenge: "Designing a functional GUI",
        solution:
          "Organized controls and outputs into a clear interface for easier data analysis.",
      },
    ],
    outcome:
      "Successfully developed a MATLAB-based graphical application that automates the generation of frequency distribution tables and corresponding graphical visualizations. Streamlined statistical data analysis by transforming raw datasets into organized tables and meaningful charts, improving data interpretation, reducing manual computation, and making statistical insights easier to understand.",
  },
  {
    id: 7,
    authors: ["Zeri Aaron E. Malacas"],
    title: "CheckMe!",
    overview:
      "A desktop application with a website documentation made for teachers to check students' quizzes.",
    description: `A desktop application developed to help teachers efficiently manage and evaluate students' quiz results, accompanied by a 
    dedicated web-based documentation platform. It streamlines the checking process, simplifies score management, and provides 
    teachers with an accessible reference guide for understanding and utilizing the application's features.`,
    category: "Frontend & Software Development",
    image: checkMeImage,
    gallery: [],
    tech: ["HTML", "CSS", "JavaScript", "Tkinter"],
    features: [
      "Automated Quiz Checking",
      "Score Management and Evaluation",
      "Web-Based Documentation",
    ],
    github: "https://github.com/zeriaaron/CheckMe",
    year: 2022,
    difficulty: 8,
    cas: [
      {
        id: 1,
        challenge: "Automating quiz checking",
        solution:
          "Implemented JavaScript and Python logic to compare answers and calculate scores automatically.",
      },
      {
        id: 2,
        challenge: "Managing the desktop interface",
        solution:
          "Used Tkinter to organize the application's controls and result displays.",
      },
      {
        id: 3,
        challenge: "Making the system easy to understand",
        solution:
          "Created web-based documentation explaining the application's functions and usage.",
      },
    ],
    outcome:
      "Successfully developed a desktop-based application that streamlines the process of checking, evaluating, and recording students' quiz results. Complemented the application with web-based documentation to guide teachers in using its features and functionalities, improving assessment efficiency, simplifying score management, and providing an accessible reference for system operations.",
  },
  {
    id: 8,
    authors: ["Zeri Aaron E. Malacas"],
    title: "Traffic Lights Pulo Diezmo Road",
    overview:
      "A miniature software and hardware development that reflects the Pulo Diezmo Road's traffic lights at Laguna.",
    description: `A miniature traffic light simulation project that integrates software and hardware development to replicate the actual 
    traffic light system along Pulo Diezmo Road in Laguna. It demonstrates the practical application of electronics, 
    circuit design, and programming by simulating traffic signal sequences and control mechanisms, showcasing the 
    integration of hardware components and software logic in a functional model.`,
    category: "Electronics",
    image: trafficImage,
    gallery: [],
    tech: [
      "Arduino UNO",
      "7-segment display",
      "Resistor",
      "Integrated Circuit",
      "LED",
    ],
    features: [
      "Traffic Signal Simulation",
      "Hardware and Circuit Integration",
      "Programmed Control Logic",
    ],
    github: "",
    year: 2023,
    difficulty: 4,
    cas: [
      {
        id: 1,
        challenge: "Replicating real-world traffic signal sequences and timing",
        solution:
          "Developed programmed control logic to simulate accurate traffic light sequences and timed transitions.",
      },
      {
        id: 2,
        challenge: "Integrating electronic components with software control",
        solution:
          "Designed and assembled the circuitry, connecting hardware components to the programmed controller.",
      },
      {
        id: 3,
        challenge: "Ensuring reliable system operation",
        solution:
          "Tested and refined the hardware connections and control logic for consistent and synchronized traffic signal behavior.",
      },
    ],
    outcome:
      "Successfully developed a functional miniature traffic light simulation that replicates the traffic signal operations along Pulo Diezmo Road in Laguna. Integrated hardware components, circuit design, and programmed control logic to simulate traffic light sequences and demonstrate the practical application of electronics engineering, embedded systems, and hardware-software integration.",
  },
];
