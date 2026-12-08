import personalWebsiteImage from "../assets/personal_website.png";
import spokenImage from "../assets/spoken.jpg";
import philiriImage from "../assets/philiri.png";
import smartCalculatorImage from "../assets/smart_calculator.png";
import freqTableImage from "../assets/freq_table.png";
import checkMeImage from "../assets/checkme.png";
import trafficImage from "../assets/traffic_lights.png";
import littleImage from "../assets/little_lemon.png";

export const projects = [
  {
    id: 1,
    title: "Personal Website",
    description:
      "A personalized website for showcasing my skills, experience, work and providing information about me",
    category: "Frontend Development",
    image: personalWebsiteImage,
    gallery: [personalWebsiteImage, spokenImage, littleImage, trafficImage],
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
    github: "https://github.com/zeriaaron/personal-website",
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
      "Developed a responsive personal portfolio that effectively showcases my skills, experience, projects, and contact information through a modern and interactive interface.",
  },
  {
    id: 2,
    title: "Little Lemon Restaurant Website",
    description:
      "A website dedicated for the completing the project in the Meta Frontend Development Professional Certificate",
    category: "Frontend Development",
    image: littleImage,
    gallery: [personalWebsiteImage, spokenImage, freqTableImage],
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
    features: ["Sabi", "Lets", "Asdasd"],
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
      "Developed a functional restaurant website that demonstrates responsive UI design, routing, form handling, and state management using modern React development practices.",
  },
  {
    id: 3,
    title: "Spoken",
    description:
      "Filipino sign language translator utilizing Computer Vision and Hand Landmark Detection for Deaf and Mute Individuals",
    category: "Artificial Intelligence",
    image: spokenImage,
    gallery: [personalWebsiteImage, spokenImage, freqTableImage],
    tech: [
      "Python",
      "MediaPipe",
      "LSTM",
      "TensorFlow",
      "Keras",
      "OpenCV",
      "Tkinter",
    ],
    features: ["Sabi", "Lets", "Asdasd"],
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
      "Developed a computer vision-based Filipino Sign Language translator capable of detecting hand landmarks and classifying gestures to provide accessible communication assistance.",
  },
  {
    id: 4,
    title: "Philippine Informal Reading Inventory",
    description:
      "An app that automates the calculation of students' informal reading inventory in Mamatid Elementary School",
    category: "Data Automation",
    image: philiriImage,
    gallery: [personalWebsiteImage, spokenImage, freqTableImage],
    tech: ["Excel VBA"],
    features: ["Sabi", "Lets", "Asdasd"],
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
      "Automated the calculation and classification process of students' reading inventory, reducing manual computation and making assessment results faster and more consistent for teachers.",
  },
  {
    id: 5,
    title: "Smart Calculator",
    description:
      "A smart calculator application that extends its funcionality on an advanced and complex mathematical operations.",
    category: "Software Development & Mathematics",
    image: smartCalculatorImage,
    gallery: [personalWebsiteImage, spokenImage, freqTableImage],
    tech: ["MATLAB"],
    features: ["Sabi", "Lets", "Asdasd"],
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
      "Developed an advanced MATLAB calculator capable of performing complex mathematical operations through a user-friendly application interface.",
  },
  {
    id: 6,
    title: "Frequency Distribution Table",
    description:
      "An app with graphical user interface that provides beautiful views and graphs of the complete information of the chart.",
    category: "Software Development & Mathematics",
    image: freqTableImage,
    gallery: [personalWebsiteImage, spokenImage, freqTableImage],
    tech: ["MATLAB"],
    features: ["Sabi", "Lets", "Asdasd"],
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
      "Developed a MATLAB GUI that automatically generates frequency distribution tables and graphical representations, simplifying statistical data analysis.",
  },
  {
    id: 7,
    title: "CheckMe!",
    description: `A desktop application with a website documentation made for teachers to check students' quizzes.`,
    category: "Frontend & Software Development",
    image: checkMeImage,
    gallery: [personalWebsiteImage, spokenImage, freqTableImage],
    tech: ["HTML", "CSS", "JavaScript", "Tkinter"],
    features: ["Sabi", "Lets", "Asdasd"],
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
      "Developed a desktop application that helps teachers efficiently check and record students' quiz results while providing supporting web documentation for the system.",
  },
  {
    id: 8,
    title: "Traffic Lights Pulo Diezmo Road",
    description: `A miniature software and hardware development that reflects the Pulo Diezmo Road's traffic lights at Laguna.`,
    category: "Electronics",
    image: trafficImage,
    gallery: [personalWebsiteImage, spokenImage, freqTableImage],
    tech: ["Arduino UNO", "7-segment display"],
    features: ["Sabi", "Lets", "Asdasd"],
    github: "",
    year: 2023,
    difficulty: 4,
    cas: [
      {
        id: 1,
        challenge: "I am challenged with",
        solution: "This is my solution",
      },
      {
        id: 2,
        challenge: "I am challenged with",
        solution: "This is my solution",
      },
    ],
  },
];
