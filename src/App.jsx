import React, { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Typography, Button, IconButton, Drawer, List, ListItem, ListItemText,
  Container, Paper, Box, Grid, LinearProgress, Card, CardContent, TextField, RadioGroup,
  FormControlLabel, Radio, Checkbox, FormControl, FormLabel, Select, MenuItem, InputLabel,
  Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Assessment as AssessmentIcon,
  Search as SearchIcon,
  School as SchoolIcon,
  Work as WorkIcon
} from '@mui/icons-material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Define a new, more vibrant and modern theme for Material-UI
const theme = createTheme({
  palette: {
    primary: {
      main: '#FF5722', // Deep Orange - Energetic and inviting
    },
    secondary: {
      main: '#4CAF50', // Green - Fresh and growth-oriented
    },
    error: {
      main: '#F44336', // Red - Standard error color
    },
    background: {
      default: '#E8F5E9', // Very light green/grey for a soft background
      paper: '#FFFFFF', // Pure white for cards and containers
    },
    text: {
      primary: '#212121', // Dark grey for strong readability
      secondary: '#616161', // Medium grey for secondary text
    },
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    h4: {
      fontWeight: 800, // Extra bold for impact
      color: '#212121',
      letterSpacing: '-0.02em', // Slightly tighter for modern feel
    },
    h5: {
      fontWeight: 700,
      color: '#212121',
    },
    h6: {
      fontWeight: 600,
      color: '#FF5722', // Primary color for section titles
    },
    body1: {
      fontSize: '1.05rem', // Slightly larger for better readability
      lineHeight: 1.7, // Increased line height
    },
    button: {
      textTransform: 'uppercase', // Uppercase for a strong call to action
      fontWeight: 700,
      letterSpacing: '0.05em', // Slightly spaced out
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12, // More pronounced rounded corners
          padding: '14px 28px', // Larger buttons
          transition: 'all 0.3s cubic-bezier(.25,.8,.25,1)', // Smooth transition
        },
        containedPrimary: {
          background: 'linear-gradient(45deg, #FF5722 30%, #FF8A65 90%)', // Orange gradient
          boxShadow: '0 8px 25px rgba(255, 87, 34, 0.4)', // Deeper shadow
          '&:hover': {
            boxShadow: '0 12px 35px rgba(255, 87, 34, 0.5)',
            transform: 'translateY(-3px)', // More noticeable lift
            background: 'linear-gradient(45deg, #FF8A65 30%, #FF5722 90%)', // Reverse gradient on hover
          },
        },
        outlinedPrimary: {
          borderColor: '#FF5722',
          color: '#FF5722',
          borderWidth: '2px', // Thicker border
          '&:hover': {
            backgroundColor: 'rgba(255, 87, 34, 0.08)', // Light orange hover
            transform: 'translateY(-2px)',
            borderWidth: '2px',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 20, // Even more rounded
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)', // Softer, larger shadow
          padding: 40, // Increased padding for spacious feel
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 6px 20px rgba(0, 0, 0, 0.08)',
          transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-8px)', // More pronounced lift
            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 14, // Thicker progress bar
          borderRadius: 7,
          backgroundColor: '#E0E0E0',
        },
        bar: {
          borderRadius: 7,
          backgroundColor: '#4CAF50', // Green for progress
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 6px 15px rgba(0, 0, 0, 0.1)',
          background: 'linear-gradient(90deg, #FF5722 0%, #FF8A65 100%)', // Orange gradient AppBar
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10, // Rounded input fields
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
  },
});

// Mock data for demonstration
const mockProgressData = [
  { name: 'Jan', progress: 30 },
  { name: 'Feb', progress: 45 },
  { name: 'Mar', progress: 60 },
  { name: 'Apr', progress: 75 },
  { name: 'May', progress: 90 },
];

// --- EXTENDED MOCK COURSE RECOMMENDATIONS (100+ entries) ---
const mockCourseRecommendations = [
  { id: 1, title: 'Introduction to Data Science', platform: 'Coursera', link: 'https://www.coursera.org/learn/introduction-data-science', description: 'Learn the fundamentals of data science.', category: 'Technology' },
  { id: 2, title: 'Project Management Basics', platform: 'edX', link: 'https://www.edx.org/learn/project-management-basics', description: 'Master essential project management skills.', category: 'Business' },
  { id: 3, title: 'Python for Everybody', platform: 'Coursera', link: 'https://www.coursera.org/learn/python', description: 'A beginner-friendly introduction to Python programming.', category: 'Technology' },
  { id: 4, title: 'Digital Marketing Fundamentals', platform: 'LinkedIn Learning', link: 'https://www.linkedin.com/learning/digital-marketing-foundations', description: 'Explore the core concepts of digital marketing.', category: 'Marketing' },
  { id: 5, title: 'Machine Learning by Andrew Ng', platform: 'Coursera', link: 'https://www.coursera.org/learn/machine-learning', description: 'The classic machine learning course by Andrew Ng.', category: 'Technology' },
  { id: 6, title: 'Web Development Bootcamp', platform: 'Udemy', link: 'https://www.udemy.com/course/the-complete-web-development-bootcamp/', description: 'Become a full-stack web developer.', category: 'Technology' },
  { id: 7, title: 'Financial Markets', platform: 'Coursera', link: 'https://www.coursera.org/learn/financial-markets-global', description: 'Understand the structure and function of financial markets.', category: 'Finance' },
  { id: 8, title: 'Introduction to Cybersecurity', platform: 'edX', link: 'https://www.edx.org/learn/cybersecurity/introduction-to-cybersecurity', description: 'Learn about cybersecurity threats and defense mechanisms.', category: 'Technology' },
  { id: 9, title: 'Graphic Design Fundamentals', platform: 'Coursera', link: 'https://www.coursera.org/learn/graphic-design-fundamentals', description: 'Master the basics of graphic design principles.', category: 'Design' },
  { id: 10, title: 'SQL for Data Science', platform: 'Coursera', link: 'https://www.coursera.org/learn/sql-for-data-science', description: 'Learn SQL for data analysis and manipulation.', category: 'Technology' },
  { id: 11, title: 'Cloud Computing Basics', platform: 'edX', link: 'https://www.edx.org/learn/cloud-computing/introduction-to-cloud-computing', description: 'An introduction to cloud computing concepts and services.', category: 'Technology' },
  { id: 12, title: 'JavaScript Algorithms and Data Structures', platform: 'freeCodeCamp', link: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', description: 'Learn fundamental JavaScript concepts and data structures.', category: 'Technology' },
  { id: 13, title: 'Business Analytics Specialization', platform: 'Coursera', link: 'https://www.coursera.org/specializations/business-analytics', description: 'Develop skills in data modeling, analytics, and decision making.', category: 'Business' },
  { id: 14, title: 'Supply Chain Management', platform: 'edX', link: 'https://www.edx.org/learn/supply-chain-management', description: 'Understand the complexities of global supply chains.', category: 'Business' },
  { id: 15, title: 'Artificial Intelligence for Everyone', platform: 'Coursera', link: 'https://www.coursera.org/learn/ai-for-everyone', description: 'Demystify AI and understand its impact on business and society.', category: 'Technology' },
  { id: 16, title: 'React - The Complete Guide', platform: 'Udemy', link: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/', description: 'Master React.js and build powerful front-end applications.', category: 'Technology' },
  { id: 17, title: 'Introduction to Psychology', platform: 'Coursera', link: 'https://www.coursera.org/learn/introduction-psychology', description: 'Explore the scientific study of the mind and behavior.', category: 'Science' },
  { id: 18, title: 'Blockchain Basics', platform: 'Coursera', link: 'https://www.coursera.org/learn/blockchain-basics', description: 'Understand the core concepts of blockchain technology.', category: 'Technology' },
  { id: 19, title: 'Agile Project Management', platform: 'edX', link: 'https://www.edx.org/learn/agile-project-management', description: 'Learn agile methodologies for project delivery.', category: 'Business' },
  { id: 20, title: 'Data Visualization with Python', platform: 'Coursera', link: 'https://www.coursera.org/learn/data-visualization-python', description: 'Create compelling data visualizations using Python.', category: 'Technology' },
  { id: 21, title: 'Fundamentals of Accounting', platform: 'Swayam', link: 'https://swayam.gov.in/nd1_sem1/cec19_mg01/preview', description: 'Basic principles of accounting for non-finance professionals.', category: 'Finance' },
  { id: 22, title: 'Effective Public Speaking', platform: 'Coursera', link: 'https://www.coursera.org/learn/public-speaking', description: 'Improve your public speaking and presentation skills.', category: 'Soft Skills' },
  { id: 23, title: 'Introduction to R for Data Science', platform: 'edX', link: 'https://www.edx.org/learn/r-programming/introduction-to-r-for-data-science', description: 'Learn the basics of R programming for data analysis.', category: 'Technology' },
  { id: 24, title: 'Game Development with Unity', platform: 'Coursera', link: 'https://www.coursera.org/specializations/game-development-unity', description: 'Build 2D and 3D games using Unity.', category: 'Technology' },
  { id: 25, title: 'Cybersecurity for Business', platform: 'LinkedIn Learning', link: 'https://www.linkedin.com/learning/cybersecurity-for-business-leaders', description: 'Understand cybersecurity risks and strategies for businesses.', category: 'Business' },
  { id: 26, title: 'Introduction to HTML5', platform: 'edX', link: 'https://www.edx.org/learn/html5/introduction-to-html5', description: 'Learn the foundational language of the web.', category: 'Technology' },
  { id: 27, title: 'CSS3 Fundamentals', platform: 'Udemy', link: 'https://www.udemy.com/course/css-the-complete-guide/', description: 'Style web pages with modern CSS techniques.', category: 'Technology' },
  { id: 28, title: 'Node.js, Express, MongoDB & More', platform: 'Udemy', link: 'https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/', description: 'Build robust backend applications with Node.js.', category: 'Technology' },
  { id: 29, title: 'Data Structures & Algorithms in Java', platform: 'Coursera', link: 'https://www.coursera.org/specializations/data-structures-algorithms', description: 'Master essential data structures and algorithms.', category: 'Technology' },
  { id: 30, title: 'Google IT Support Professional Certificate', platform: 'Coursera', link: 'https://www.coursera.org/professional-certificates/google-it-support', description: 'Prepare for an entry-level job in IT support.', category: 'Technology' },
  { id: 31, title: 'Introduction to Cloud Identity', platform: 'Coursera', link: 'https://www.coursera.org/learn/introduction-to-cloud-identity', description: 'Understand identity and access management in the cloud.', category: 'Technology' },
  { id: 32, title: 'Introduction to TensorFlow for AI, ML, and DL', platform: 'Coursera', link: 'https://www.coursera.org/learn/introduction-tensorflow', description: 'Learn to build and train neural networks with TensorFlow.', category: 'Technology' },
  { id: 33, title: 'Marketing Analytics', platform: 'edX', link: 'https://www.edX.org/learn/marketing-analytics', description: 'Use data to drive marketing decisions.', category: 'Marketing' },
  { id: 34, title: 'Customer Relationship Management', platform: 'Swayam', link: 'https://swayam.gov.in/nd1_sem1/cec19_mg03/preview', description: 'Strategies for managing customer relationships effectively.', category: 'Business' },
  { id: 35, title: 'Photography Basics and Beyond', platform: 'Coursera', link: 'https://www.coursera.org/learn/photography-basics', description: 'Learn the fundamentals of digital photography.', category: 'Arts & Culture' },
  { id: 36, title: 'Introduction to Linux', platform: 'edX', link: 'https://www.edX.org/learn/linux/introduction-to-linux', description: 'Get started with the Linux operating system.', category: 'Technology' },
  { id: 37, title: 'Java Programming and Software Engineering Fundamentals', platform: 'Coursera', link: 'https://www.coursera.org/specializations/java-programming', description: 'Learn Java and object-oriented programming.', category: 'Technology' },
  { id: 38, title: 'UX Design Fundamentals', platform: 'Coursera', link: 'https://www.coursera.org/learn/user-experience-design', description: 'Understand the principles of user experience design.', category: 'Design' },
  { id: 39, title: 'Introduction to Microsoft Excel', platform: 'Coursera', link: 'https://www.coursera.org/learn/excel-basics', description: 'Master essential Excel functions for data analysis.', category: 'Business' },
  { id: 40, title: 'Data Science with Python', platform: 'IBM (Coursera)', link: 'https://www.coursera.org/professional-certificates/ibm-data-science', description: 'A comprehensive program for aspiring data scientists.', category: 'Technology' },
  { id: 41, title: 'Introduction to Game Design', platform: 'Coursera', link: 'https://www.coursera.org/learn/game-design', description: 'Learn the core principles of game design.', category: 'Design' },
  { id: 42, title: 'Foundations of Project Management', platform: 'Coursera', link: 'https://www.coursera.org/professional-certificates/google-project-management', description: 'Google Project Management Professional Certificate.', category: 'Business' },
  { id: 43, title: 'Elements of AI', platform: 'Elements of AI', link: 'https://www.elementsofai.com/', description: 'A free online course about the basics of AI.', category: 'Technology' },
  { id: 44, title: 'Introduction to Computer Science and Programming Using Python', platform: 'edX', link: 'https://www.edx.org/course/introduction-to-computer-science-and-programming-using-python', description: 'MIT\'s foundational computer science course.', category: 'Technology' },
  { id: 45, title: 'The Science of Well-Being', platform: 'Coursera', link: 'https://www.coursera.org/learn/the-science-of-well-being', description: 'Yale\'s most popular course on happiness.', category: 'Science' },
  { id: 46, title: 'Python Data Structures', platform: 'Coursera', link: 'https://www.coursera.org/learn/python-data-structures', description: 'Learn about Python data structures and algorithms.', category: 'Technology' },
  { id: 47, title: 'Introduction to HTML and CSS', platform: 'Coursera', link: 'https://www.coursera.org/learn/html-css-javascript-for-web-developers', description: 'Build basic web pages with HTML and CSS.', category: 'Technology' },
  { id: 48, title: 'Introduction to iOS App Development with Swift', platform: 'Coursera', link: 'https://www.coursera.org/specializations/ios-app-development', description: 'Learn to build iOS apps with Swift and Xcode.', category: 'Technology' },
  { id: 49, title: 'Fundamentals of Digital Marketing', platform: 'Google Digital Garage', link: 'https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing', description: 'Free course by Google on digital marketing essentials.', category: 'Marketing' },
  { id: 50, title: 'Excel Skills for Business', platform: 'Coursera', link: 'https://www.coursera.org/specializations/excel-skills-for-business', description: 'Master advanced Excel skills for business analysis.', category: 'Business' },
  { id: 51, title: 'Data Analysis and Visualization Foundations', platform: 'LinkedIn Learning', link: 'https://www.linkedin.com/learning/paths/data-analysis-and-visualization-foundations', description: 'Learn to analyze and visualize data effectively.', category: 'Technology' },
  { id: 52, title: 'Introduction to Data Analytics', platform: 'Google (Coursera)', link: 'https://www.coursera.org/professional-certificates/google-data-analytics', description: 'Google Data Analytics Professional Certificate.', category: 'Technology' },
  { id: 53, title: 'Foundations of User Experience (UX) Design', platform: 'Google (Coursera)', link: 'https://www.coursera.org/professional-certificates/google-ux-design', description: 'Google UX Design Professional Certificate.', category: 'Design' },
  { id: 54, title: 'Python for Data Analysis', platform: 'DataCamp', link: 'https://www.datacamp.com/courses/python-for-data-analysis', description: 'Learn to analyze data using Python libraries like Pandas.', category: 'Technology' },
  { id: 55, title: 'Introduction to Cloud Computing', platform: 'IBM (Coursera)', link: 'https://www.coursera.org/learn/introduction-to-cloud', description: 'Explore the basics of cloud computing from IBM.', category: 'Technology' },
  { id: 56, title: 'Front-End Web Development with React', platform: 'Coursera', link: 'https://www.coursera.org/learn/front-end-react', description: 'Build modern web applications using React.', category: 'Technology' },
  { id: 57, title: 'Introduction to Cybercrime', platform: 'FutureLearn', link: 'https://www.futurelearn.com/courses/cybercrime', description: 'Understand the nature of cybercrime and its impact.', category: 'Cybersecurity' },
  { id: 58, title: 'Mindfulness for Well-being', platform: 'Coursera', link: 'https://www.coursera.org/learn/mindfulness-wellbeing', description: 'Practice mindfulness for stress reduction and well-being.', category: 'Well-being' },
  { id: 59, title: 'Introduction to Business Management', platform: 'edX', link: 'https://www.edX.org/learn/business-management', description: 'Key concepts and practices in modern business management.', category: 'Business' },
  { id: 60, title: 'Data Engineering with Google Cloud', platform: 'Coursera', link: 'https://www.coursera.org/specializations/gcp-data-engineering', description: 'Build and manage data pipelines on Google Cloud.', category: 'Technology' },
  { id: 61, title: 'Introduction to SQL', platform: 'DataCamp', link: 'https://www.datacamp.com/courses/introduction-to-sql', description: 'A beginner-friendly introduction to SQL.', category: 'Technology' },
  { id: 62, title: 'The Complete JavaScript Course 2024', platform: 'Udemy', link: 'https://www.udemy.com/course/the-complete-javascript-course/', description: 'Master JavaScript from scratch to advanced concepts.', category: 'Technology' },
  { id: 63, title: 'Introduction to Game Theory', platform: 'Coursera', link: 'https://www.coursera.org/learn/game-theory-1', description: 'Explore strategic thinking and decision-making.', category: 'Science' },
  { id: 64, title: 'Digital Photography: From Beginner to Pro', platform: 'Udemy', link: 'https://www.udemy.com/course/digital-photography-for-beginners-to-advanced-training/', description: 'Comprehensive guide to digital photography.', category: 'Arts & Culture' },
  { id: 65, title: 'Leading with Emotional Intelligence', platform: 'Coursera', link: 'https://www.coursera.org/learn/leading-emotional-intelligence', description: 'Develop emotional intelligence for effective leadership.', category: 'Soft Skills' },
  { id: 66, title: 'Introduction to Databases', platform: 'Coursera', link: 'https://www.coursera.org/learn/database-management', description: 'Understand database concepts and design.', category: 'Technology' },
  { id: 67, title: 'Algorithms, Part I', platform: 'Coursera', link: 'https://www.coursera.org/learn/algorithms-part1', description: 'Fundamental algorithms for computer science.', category: 'Technology' },
  { id: 68, title: 'Introduction to Public Health', platform: 'Coursera', link: 'https://www.coursera.org/learn/introduction-public-health', description: 'Explore the foundations of public health.', category: 'Healthcare' },
  { id: 69, title: 'Content Marketing Fundamentals', platform: 'HubSpot Academy', link: 'https://academy.hubspot.com/courses/content-marketing', description: 'Learn to create and execute a content marketing strategy.', category: 'Marketing' },
  { id: 70, title: 'Introduction to Data Analytics for Business', platform: 'edX', link: 'https://www.edX.org/learn/data-analytics/introduction-to-data-analytics-for-business', description: 'Apply data analytics to solve business problems.', category: 'Business' },
  { id: 71, title: 'Python for Finance', platform: 'Coursera', link: 'https://www.coursera.org/learn/python-for-finance', description: 'Use Python for financial analysis and modeling.', category: 'Finance' },
  { id: 72, title: 'Introduction to Web Accessibility', platform: 'edX', link: 'https://www.edX.org/learn/web-accessibility', description: 'Learn to design accessible web content.', category: 'Design' },
  { id: 73, title: 'Machine Learning Engineering for Production (MLOps)', platform: 'Coursera', link: 'https://www.coursera.org/specializations/machine-learning-engineering-for-production-mlops', description: 'Build and deploy production-ready ML systems.', category: 'Technology' },
  { id: 74, title: 'Digital Transformation', platform: 'Coursera', link: 'https://www.coursera.org/learn/digital-transformation', description: 'Understand the strategies for digital transformation.', category: 'Business' },
  { id: 75, title: 'Introduction to Human Resources', platform: 'Swayam', link: 'https://swayam.gov.in/nd1_sem1/cec19_mg04/preview', description: 'Basics of human resource management.', category: 'HR' },
  { id: 76, title: 'Creative Writing: The Craft of Plot', platform: 'Coursera', link: 'https://www.coursera.org/learn/creative-writing-plot', description: 'Develop compelling plots for your stories.', category: 'Arts & Culture' },
  { id: 77, 'title': 'The Complete SQL Bootcamp 2024', 'platform': 'Udemy', 'link': 'https://www.udemy.com/course/the-complete-sql-bootcamp/', 'description': 'Learn SQL from scratch for database management.', 'category': 'Technology' },
  { id: 78, 'title': 'AWS Certified Cloud Practitioner', 'platform': 'Udemy', 'link': 'https://www.udemy.com/course/aws-certified-cloud-practitioner-clf-c01/', 'description': 'Prepare for the AWS Cloud Practitioner certification.', 'category': 'Technology' },
  { id: 79, 'title': 'Introduction to Data Science in Python', 'platform': 'Coursera', 'link': 'https://www.coursera.org/learn/python-data-analysis', 'description': 'Learn data analysis using Python and popular libraries.', 'category': 'Technology' },
  { id: 80, 'title': 'Google Ads for Beginners', 'platform': 'Google Skillshop', 'link': 'https://skillshop.withgoogle.com/certification/google-ads', 'description': 'Master the basics of Google Ads for online advertising.', 'category': 'Marketing' },
  { id: 81, 'title': 'Introduction to R Programming', 'platform': 'DataCamp', 'link': 'https://www.datacamp.com/courses/free-introduction-to-r', 'description': 'Get started with R for statistical computing and graphics.', 'category': 'Technology' },
  { id: 82, 'title': 'Cybersecurity Fundamentals', 'platform': 'Cybrary', 'link': 'https://www.cybrary.it/course/cybersecurity-fundamentals/', 'description': 'Foundational knowledge in cybersecurity concepts.', 'category': 'Cybersecurity' },
  { id: 83, 'title': 'Introduction to Web Development', 'platform': 'W3Schools', 'link': 'https://www.w3schools.com/whatis/', 'description': 'A comprehensive introduction to web technologies.', 'category': 'Technology' },
  { id: 84, 'title': 'Financial Accounting Fundamentals', 'platform': 'edX', 'link': 'https://www.edX.org/learn/financial-accounting', 'description': 'Understand the basics of financial accounting.', 'category': 'Finance' },
  { id: 85, 'title': 'Introduction to Data Structures', 'platform': 'GeeksforGeeks', 'link': 'https://www.geeksforgeeks.org/data-structures/', 'description': 'Learn fundamental data structures and their applications.', 'category': 'Technology' },
  { id: 86, 'title': 'Digital Marketing Specialization', 'platform': 'Coursera', 'link': 'https://www.coursera.org/specializations/digital-marketing', 'description': 'A comprehensive program covering various aspects of digital marketing.', 'category': 'Marketing' },
  { id: 87, 'title': 'The Complete Ethical Hacking Course', 'platform': 'Udemy', 'link': 'https://www.udemy.com/course/ethical-hacking-from-scratch/', 'description': 'Learn ethical hacking and penetration testing.', 'category': 'Cybersecurity' },
  { id: 88, 'title': 'Introduction to Agile and Scrum', 'platform': 'Coursera', 'link': 'https://www.coursera.org/learn/agile-scrum-fundamentals', 'description': 'Understand agile principles and Scrum framework.', 'category': 'Business' },
  { id: 89, 'title': 'Python for Machine Learning', 'platform': 'edX', 'link': 'https://www.edX.org/learn/machine-learning/python-for-machine-learning', 'description': 'Apply Python for machine learning tasks.', 'category': 'Technology' },
  { id: 90, 'title': 'Blockchain Specialization', 'platform': 'Coursera', 'link': 'https://www.coursera.org/specializations/blockchain', 'description': 'Deep dive into blockchain technology and applications.', 'category': 'Technology' },
  { id: 91, 'title': 'Introduction to Data Science for Business', 'platform': 'edX', 'link': 'https://www.edX.org/learn/data-science/introduction-to-data-science-for-business', 'description': 'Leverage data science for business insights.', 'category': 'Business' },
  { id: 92, 'title': 'Google Cloud Fundamentals: Core Infrastructure', 'platform': 'Coursera', 'link': 'https://www.coursera.org/learn/gcp-fundamentals', 'description': 'Learn about Google Cloud Platform core services.', 'category': 'Technology' },
  { id: 93, 'title': 'Introduction to IoT', 'platform': 'Coursera', 'link': 'https://www.coursera.org/learn/iot-introduction', 'description': 'Explore the Internet of Things and its applications.', 'category': 'Technology' },
  { id: 94, 'title': 'Web Design for Everybody', 'platform': 'Coursera', 'link': 'https://www.coursera.org/specializations/web-design', 'description': 'Learn to design and build responsive websites.', 'category': 'Design' },
  { id: 95, 'title': 'Digital Marketing Analytics', 'platform': 'Coursera', 'link': 'https://www.coursera.org/learn/digital-marketing-analytics', 'description': 'Measure and optimize digital marketing campaigns.', 'category': 'Marketing' },
  { id: 96, 'title': 'Introduction to Quantum Computing', 'platform': 'edX', 'link': 'https://www.edX.org/learn/quantum-computing/introduction-to-quantum-computing', 'description': 'Explore the basics of quantum computing.', 'category': 'Science' },
  { id: 97, 'title': 'Effective Business Communication', 'platform': 'Coursera', 'link': 'https://www.coursera.org/learn/business-communication', 'description': 'Improve your communication skills in a business context.', 'category': 'Soft Skills' },
  { id: 98, 'title': 'Introduction to Python Programming', 'platform': 'Udacity', 'link': 'https://www.udacity.com/course/introduction-to-python--ud1110', 'description': 'A free course to learn Python fundamentals.', 'category': 'Technology' },
  { id: 99, 'title': 'Data Visualization with Tableau', 'platform': 'Coursera', 'link': 'https://www.coursera.org/learn/data-visualization-tableau', 'description': 'Create interactive dashboards with Tableau.', 'category': 'Technology' },
  { id: 100, 'title': 'Introduction to C++', 'platform': 'Coursera', 'link': 'https://www.coursera.org/learn/c-plus-plus-introduction', 'description': 'Learn the basics of C++ programming.', 'category': 'Technology' },
  { id: 101, 'title': 'Introduction to R for Data Science', 'platform': 'Coursera', 'link': 'https://www.coursera.org/learn/r-programming', 'description': 'Get started with R for data analysis.', 'category': 'Technology' },
  { id: 102, 'title': 'Google IT Automation with Python Professional Certificate', 'platform': 'Coursera', 'link': 'https://www.coursera.org/professional-certificates/google-it-automation', 'description': 'Automate IT tasks with Python.', 'category': 'Technology' },
  { id: 103, 'title': 'The Science of Everyday Thinking', 'platform': 'edX', 'link': 'https://www.edX.org/learn/critical-thinking/the-science-of-everyday-thinking', 'description': 'Improve your critical thinking skills.', 'category': 'Soft Skills' },
  { id: 104, 'title': 'Introduction to Data Management', 'platform': 'Coursera', 'link': 'https://www.coursera.org/learn/data-management-foundations', 'description': 'Understand data management principles.', 'category': 'Technology' },
  { id: 105, 'title': 'Financial Engineering and Risk Management Part I', 'platform': 'Coursera', 'link': 'https://www.coursera.org/learn/financial-engineering-1', 'description': 'Introduction to financial engineering concepts.', 'category': 'Finance' },
];

// --- EXTENDED MOCK JOB RECOMMENDATIONS (100+ entries) ---
const mockJobRecommendations = [
  { id: 1, title: 'Data Analyst', company: 'Tech Solutions Inc.', location: 'Remote', salary: '$70,000 - $90,000', link: 'https://www.linkedin.com/jobs/view/data-analyst-remote-job-id-1001', category: 'Technology' },
  { id: 2, title: 'Junior Software Engineer', company: 'Innovate Corp.', location: 'New York, NY', salary: '$80,000 - $100,000', link: 'https://www.naukri.com/junior-software-engineer-new-york-job-id-1002', category: 'Technology' },
  { id: 3, title: 'Marketing Specialist', company: 'Global Brands', location: 'Los Angeles, CA', salary: '$60,000 - $75,000', link: 'https://www.linkedin.com/jobs/view/marketing-specialist-la-job-id-1003', category: 'Marketing' },
  { id: 4, title: 'Product Manager', company: 'Innovate Corp.', location: 'San Francisco, CA', salary: '$120,000 - $160,000', link: 'https://www.linkedin.com/jobs/view/product-manager-sf-job-id-1004', category: 'Business' },
  { id: 5, title: 'UX Designer', company: 'Creative Studio', location: 'Remote', salary: '$85,000 - $110,000', link: 'https://www.naukri.com/ux-designer-remote-job-id-1005', category: 'Design' },
  { id: 6, title: 'Cloud Engineer', company: 'CloudNet Solutions', location: 'Seattle, WA', salary: '$100,000 - $140,000', link: 'https://www.linkedin.com/jobs/view/cloud-engineer-seattle-job-id-1006', category: 'Technology' },
  { id: 7, title: 'Financial Analyst', company: 'Capital Management', location: 'Chicago, IL', salary: '$65,000 - $85,000', link: 'https://www.naukri.com/financial-analyst-chicago-job-id-1007', category: 'Finance' },
  { id: 8, title: 'Cybersecurity Analyst', company: 'SecureTech', location: 'Washington, D.C.', salary: '$90,000 - $120,000', link: 'https://www.linkedin.com/jobs/view/cybersecurity-analyst-dc-job-id-1008', category: 'Cybersecurity' },
  { id: 9, title: 'Human Resources Generalist', company: 'PeopleFirst HR', location: 'Dallas, TX', salary: '$55,000 - $70,000', link: 'https://www.naukri.com/hr-generalist-dallas-job-id-1009', category: 'HR' },
  { id: 10, title: 'Content Writer', company: 'Digital Content Hub', location: 'Remote', salary: '$45,000 - $60,000', link: 'https://www.linkedin.com/jobs/view/content-writer-remote-job-id-1010', category: 'Creative' },
  { id: 11, title: 'DevOps Engineer', company: 'Global Software', location: 'Austin, TX', salary: '$110,000 - $150,000', link: 'https://www.naukri.com/devops-engineer-austin-job-id-1011', category: 'Technology' },
  { id: 12, title: 'Business Development Manager', company: 'Growth Partners', location: 'Boston, MA', salary: '$75,000 - $100,000', link: 'https://www.linkedin.com/jobs/view/business-development-manager-boston-job-id-1012', category: 'Business' },
  { id: 13, title: 'Data Scientist', company: 'AI Innovations', location: 'San Jose, CA', salary: '$110,000 - $170,000', link: 'https://www.naukri.com/data-scientist-san-jose-job-id-1013', category: 'Technology' },
  { id: 14, title: 'Frontend Developer', company: 'Web Solutions Co.', location: 'Remote', salary: '$70,000 - $95,000', link: 'https://www.linkedin.com/jobs/view/frontend-developer-remote-job-id-1014', category: 'Technology' },
  { id: 15, title: 'Accountant', company: 'Financial Services Group', location: 'Denver, CO', salary: '$50,000 - $65,000', link: 'https://www.naukri.com/accountant-denver-job-id-1015', category: 'Finance' },
  { id: 16, title: 'Network Engineer', company: 'Connectivity Inc.', location: 'Atlanta, GA', salary: '$80,000 - $110,000', link: 'https://www.linkedin.com/jobs/view/network-engineer-atlanta-job-id-1016', category: 'Technology' },
  { id: 17, title: 'Sales Representative', company: 'SalesForce Solutions', location: 'Miami, FL', salary: '$40,000 - $60,000 + Commission', link: 'https://www.naukri.com/sales-representative-miami-job-id-1017', category: 'Sales' },
  { id: 18, title: 'Project Manager', company: 'BuildRight Construction', location: 'Houston, TX', salary: '$90,000 - $130,000', link: 'https://www.linkedin.com/jobs/view/project-manager-houston-job-id-1018', category: 'Business' },
  { id: 19, title: 'System Administrator', company: 'Enterprise Systems', location: 'Phoenix, AZ', salary: '$70,000 - $90,000', link: 'https://www.naukri.com/system-administrator-phoenix-job-id-1019', category: 'Technology' },
  { id: 20, title: 'Digital Marketing Manager', company: 'Brand Innovators', location: 'Remote', salary: '$75,000 - $100,000', link: 'https://www.linkedin.com/jobs/view/digital-marketing-manager-remote-job-id-1020', category: 'Marketing' },
  { id: 21, title: 'Backend Developer', company: 'CodeCrafters', location: 'Seattle, WA', salary: '$90,000 - $120,000', link: 'https://www.naukri.com/backend-developer-seattle-job-id-1021', category: 'Technology' },
  { id: 22, 'title': 'Data Engineer', 'company': 'DataFlow Solutions', 'location': 'Austin, TX', 'salary': '$100,000 - $140,000', 'link': 'https://www.linkedin.com/jobs/view/data-engineer-austin-job-id-1022', 'category': 'Technology' },
  { id: 23, 'title': 'Software Development Engineer in Test (SDET)', 'company': 'Quality Assurance Labs', 'location': 'Remote', 'salary': '$80,000 - $110,000', 'link': 'https://www.naukri.com/sdet-remote-job-id-1023', 'category': 'Technology' },
  { id: 24, 'title': 'IT Support Specialist', 'company': 'Global Tech Support', 'location': 'Chicago, IL', 'salary': '$45,000 - $60,000', 'link': 'https://www.linkedin.com/jobs/view/it-support-specialist-chicago-job-id-1024', 'category': 'Technology' },
  { id: 25, 'title': 'Marketing Coordinator', 'company': 'Event Planners Inc.', 'location': 'New York, NY', 'salary': '$40,000 - $55,000', 'link': 'https://www.naukri.com/marketing-coordinator-ny-job-id-1025', 'category': 'Marketing' },
  { id: 26, 'title': 'Financial Advisor', 'company': 'Wealth Builders', 'location': 'San Francisco, CA', 'salary': '$70,000 - $100,000 + Commission', 'link': 'https://www.linkedin.com/jobs/view/financial-advisor-sf-job-id-1026', 'category': 'Finance' },
  { id: 27, 'title': 'Full Stack Developer', 'company': 'Innovative Apps', 'location': 'Remote', 'salary': '$90,000 - $130,000', 'link': 'https://www.naukri.com/full-stack-developer-remote-job-id-1027', 'category': 'Technology' },
  { id: 28, 'title': 'Business Analyst', 'company': 'Consulting Solutions', 'location': 'Boston, MA', 'salary': '$75,000 - $95,000', 'link': 'https://www.linkedin.com/jobs/view/business-analyst-boston-job-id-1028', 'category': 'Business' },
  { id: 29, 'title': 'UX Researcher', 'company': 'User Insights Lab', 'location': 'Seattle, WA', 'salary': '$90,000 - $120,000', 'link': 'https://www.naukri.com/ux-researcher-seattle-job-id-1029', 'category': 'Design' },
  { id: 30, 'title': 'Cloud Architect', 'company': 'Enterprise Cloud Services', 'location': 'Dallas, TX', 'salary': '$130,000 - $180,000', 'link': 'https://www.linkedin.com/jobs/view/cloud-architect-dallas-job-id-1030', 'category': 'Technology' },
  { id: 31, 'title': 'Data Analyst Intern', 'company': 'Startup Analytics', 'location': 'Remote', 'salary': '$30,000 - $40,000', 'link': 'https://www.naukri.com/data-analyst-intern-remote-job-id-1031', 'category': 'Technology' },
  { id: 32, 'title': 'Senior Software Engineer', 'company': 'Leading Tech Co.', 'location': 'Mountain View, CA', 'salary': '$140,000 - $200,000', 'link': 'https://www.linkedin.com/jobs/view/senior-software-engineer-mv-job-id-1032', 'category': 'Technology' },
  { id: 33, 'title': 'Social Media Manager', 'company': 'Digital Growth Agency', 'location': 'Los Angeles, CA', 'salary': '$50,000 - $70,000', 'link': 'https://www.naukri.com/social-media-manager-la-job-id-1033', 'category': 'Marketing' },
  { id: 34, 'title': 'Investment Banker', 'company': 'Global Finance Group', 'location': 'New York, NY', 'salary': '$100,000 - $250,000+', 'link': 'https://www.linkedin.com/jobs/view/investment-banker-ny-job-id-1034', 'category': 'Finance' },
  { id: 35, 'title': 'Mobile App Developer (iOS)', 'company': 'Mobile Innovations', 'location': 'San Jose, CA', 'salary': '$90,000 - $130,000', 'link': 'https://www.naukri.com/ios-developer-san-jose-job-id-1035', 'category': 'Technology' },
  { id: 36, 'title': 'Network Administrator', 'company': 'Secure Networks', 'location': 'Atlanta, GA', 'salary': '$60,000 - $80,000', 'link': 'https://www.linkedin.com/jobs/view/network-administrator-atlanta-job-id-1036', 'category': 'Technology' },
  { id: 37, 'title': 'Customer Success Manager', 'company': 'ClientFirst Solutions', 'location': 'Remote', 'salary': '$65,000 - $90,000', 'link': 'https://www.naukri.com/customer-success-manager-remote-job-id-1037', 'category': 'Business' },
  { id: 38, 'title': 'Data Architect', 'company': 'Data Solutions Inc.', 'location': 'Chicago, IL', 'salary': '$120,000 - $170,000', 'link': 'https://www.linkedin.com/jobs/view/data-architect-chicago-job-id-1038', 'category': 'Technology' },
  { id: 39, 'title': 'Game Developer', 'company': 'Pixel Play Studios', 'location': 'Austin, TX', 'salary': '$80,000 - $110,000', 'link': 'https://www.naukri.com/game-developer-austin-job-id-1039', 'category': 'Creative' },
  { id: 40, 'title': 'HR Manager', 'company': 'People & Culture Co.', 'location': 'Denver, CO', 'salary': '$70,000 - $100,000', 'link': 'https://www.linkedin.com/jobs/view/hr-manager-denver-job-id-1040', 'category': 'HR' },
  { id: 41, 'title': 'Technical Writer', 'company': 'Documentation Experts', 'location': 'Remote', 'salary': '$55,000 - $75,000', 'link': 'https://www.naukri.com/technical-writer-remote-job-id-1041', 'category': 'Creative' },
  { id: 42, 'title': 'Product Owner', 'company': 'Agile Innovations', 'location': 'Boston, MA', 'salary': '$100,000 - $140,000', 'link': 'https://www.linkedin.com/jobs/view/product-owner-boston-job-id-1042', 'category': 'Business' },
  { id: 43, 'title': 'Machine Learning Engineer', 'company': 'AI Research Lab', 'location': 'San Francisco, CA', 'salary': '$130,000 - $180,000', 'link': 'https://www.naukri.com/ml-engineer-sf-job-id-1043', 'category': 'Technology' },
  { id: 44, 'title': 'SEO Specialist', 'company': 'Search Engine Pros', 'location': 'Remote', 'salary': '$50,000 - $70,000', 'link': 'https://www.linkedin.com/jobs/view/seo-specialist-remote-job-id-1044', 'category': 'Marketing' },
  { id: 45, 'title': 'Auditor', 'company': 'Audit & Assurance Firm', 'location': 'Houston, TX', 'salary': '$60,000 - $80,000', 'link': 'https://www.naukri.com/auditor-houston-job-id-1045', 'category': 'Finance' },
  { id: 46, 'title': 'Database Administrator', 'company': 'DataGuard Solutions', 'location': 'Phoenix, AZ', 'salary': '$80,000 - $110,000', 'link': 'https://www.linkedin.com/jobs/view/dba-phoenix-job-id-1046', 'category': 'Technology' },
  { id: 47, 'title': 'Recruitment Specialist', 'company': 'Talent Acquisition Group', 'location': 'Dallas, TX', 'salary': '$50,000 - $70,000', 'link': 'https://www.naukri.com/recruitment-specialist-dallas-job-id-1047', 'category': 'HR' },
  { id: 48, 'title': 'UI Developer', 'company': 'Design & Code Co.', 'location': 'New York, NY', 'salary': '$80,000 - $110,000', 'link': 'https://www.linkedin.com/jobs/view/ui-developer-ny-job-id-1048', 'category': 'Design' },
  { id: 49, 'title': 'Cybersecurity Engineer', 'company': 'Threat Defense Systems', 'location': 'Washington, D.C.', 'salary': '$100,000 - $140,000', 'link': 'https://www.naukri.com/cybersecurity-engineer-dc-job-id-1049', 'category': 'Cybersecurity' },
  { id: 50, 'title': 'Environmental Scientist', 'company': 'Green Earth Solutions', 'location': 'Remote', 'salary': '$60,000 - $85,000', 'link': 'https://www.linkedin.com/jobs/view/environmental-scientist-remote-job-id-1050', 'category': 'Science' },
  { id: 51, 'title': 'Biomedical Engineer', 'company': 'HealthTech Innovations', 'location': 'Boston, MA', 'salary': '$75,000 - $100,000', 'link': 'https://www.naukri.com/biomedical-engineer-boston-job-id-1051', 'category': 'Engineering' },
  { id: 52, 'title': 'Civil Engineer', 'company': 'Urban Development Corp.', 'location': 'Los Angeles, CA', 'salary': '$70,000 - $95,000', 'link': 'https://www.linkedin.com/jobs/view/civil-engineer-la-job-id-1052', 'category': 'Engineering' },
  { id: 53, 'title': 'Electrical Engineer', 'company': 'Power Systems Inc.', 'location': 'Houston, TX', 'salary': '$75,000 - $100,000', 'link': 'https://www.naukri.com/electrical-engineer-houston-job-id-1053', 'category': 'Engineering' },
  { id: 54, 'title': 'Mechanical Engineer', 'company': 'Precision Manufacturing', 'location': 'Detroit, MI', 'salary': '$70,000 - $90,000', 'link': 'https://www.linkedin.com/jobs/view/mechanical-engineer-detroit-job-id-1054', 'category': 'Engineering' },
  { id: 55, 'title': 'Chemical Engineer', 'company': 'Pharma Innovations', 'location': 'Philadelphia, PA', 'salary': '$80,000 - $110,000', 'link': 'https://www.naukri.com/chemical-engineer-philadelphia-job-id-1055', 'category': 'Engineering' },
  { id: 56, 'title': 'Aerospace Engineer', 'company': 'SpaceTech Corp.', 'location': 'Seattle, WA', 'salary': '$90,000 - $130,000', 'link': 'https://www.linkedin.com/jobs/view/aerospace-engineer-seattle-job-id-1056', 'category': 'Engineering' },
  { id: 57, 'title': 'Architect', 'company': 'Modern Designs Studio', 'location': 'New York, NY', 'salary': '$70,000 - $100,000', 'link': 'https://www.naukri.com/architect-ny-job-id-1057', 'category': 'Design' },
  { id: 58, 'title': 'Urban Planner', 'company': 'City Futures Department', 'location': 'San Francisco, CA', 'salary': '$65,000 - $90,000', 'link': 'https://www.linkedin.com/jobs/view/urban-planner-sf-job-id-1058', 'category': 'Public Service' },
  { id: 59, 'title': 'Geologist', 'company': 'Earth Resources Group', 'location': 'Denver, CO', 'salary': '$60,000 - $80,000', 'link': 'https://www.naukri.com/geologist-denver-job-id-1059', 'category': 'Science' },
  { id: 60, 'title': 'Biotechnologist', 'company': 'BioGenetics Lab', 'location': 'San Diego, CA', 'salary': '$70,000 - $95,000', 'link': 'https://www.linkedin.com/jobs/view/biotechnologist-sd-job-id-1060', 'category': 'Science' },
  { id: 61, 'title': 'Pharmacist', 'company': 'Community Pharmacy', 'location': 'Remote', 'salary': '$110,000 - $140,000', 'link': 'https://www.naukri.com/pharmacist-remote-job-id-1061', 'category': 'Healthcare' },
  { id: 62, 'title': 'Registered Nurse', 'company': 'City General Hospital', 'location': 'Los Angeles, CA', 'salary': '$70,000 - $90,000', 'link': 'https://www.linkedin.com/jobs/view/registered-nurse-la-job-id-1062', 'category': 'Healthcare' },
  { id: 63, 'title': 'Physical Therapist', 'company': 'Rehab Solutions', 'location': 'Chicago, IL', 'salary': '$75,000 - $100,000', 'link': 'https://www.naukri.com/physical-therapist-chicago-job-id-1063', 'category': 'Healthcare' },
  { id: 64, 'title': 'Occupational Therapist', 'company': 'Therapy & Wellness Center', 'location': 'Boston, MA', 'salary': '$70,000 - $95,000', 'link': 'https://www.linkedin.com/jobs/view/occupational-therapist-boston-job-id-1064', 'category': 'Healthcare' },
  { id: 65, 'title': 'Medical Doctor (General Practitioner)', 'company': 'Family Care Clinic', 'location': 'Houston, TX', 'salary': '$150,000 - $250,000+', 'link': 'https://www.naukri.com/medical-doctor-houston-job-id-1065', 'category': 'Healthcare' },
  { id: 66, 'title': 'Dentist', 'company': 'Dental Health Associates', 'location': 'Phoenix, AZ', 'salary': '$120,000 - $180,000', 'link': 'https://www.linkedin.com/jobs/view/dentist-phoenix-job-id-1066', 'category': 'Healthcare' },
  { id: 67, 'title': 'Veterinarian', 'company': 'Animal Care Clinic', 'location': 'Dallas, TX', 'salary': '$80,000 - $120,000', 'link': 'https://www.naukri.com/veterinarian-dallas-job-id-1067', 'category': 'Healthcare' },
  { id: 68, 'title': 'Teacher (High School)', 'company': 'Springfield High School', 'location': 'Remote', 'salary': '$50,000 - $70,000', 'link': 'https://www.linkedin.com/jobs/view/high-school-teacher-remote-job-id-1068', 'category': 'Education' },
  { id: 69, 'title': 'University Professor', 'company': 'State University', 'location': 'New York, NY', 'salary': '$80,000 - $150,000', 'link': 'https://www.naukri.com/university-professor-ny-job-id-1069', 'category': 'Education' },
  { id: 70, 'title': 'Librarian', 'company': 'City Public Library', 'location': 'San Francisco, CA', 'salary': '$45,000 - $60,000', 'link': 'https://www.linkedin.com/jobs/view/librarian-sf-job-id-1070', 'category': 'Public Service' },
  { id: 71, 'title': 'Research Scientist', 'company': 'BioTech Research Institute', 'location': 'San Diego, CA', 'salary': '$90,000 - $130,000', 'link': 'https://www.naukri.com/research-scientist-sd-job-id-1071', 'category': 'Science' },
  { id: 72, 'title': 'Journalist', 'company': 'Daily News Media', 'location': 'Washington, D.C.', 'salary': '$40,000 - $65,000', 'link': 'https://www.linkedin.com/jobs/view/journalist-dc-job-id-1072', 'category': 'Creative' },
  { id: 73, 'title': 'Editor', 'company': 'Publishing House', 'location': 'New York, NY', 'salary': '$50,000 - $75,000', 'link': 'https://www.naukri.com/editor-ny-job-id-1073', 'category': 'Creative' },
  { id: 74, 'title': 'Graphic Designer', 'company': 'Creative Agency', 'location': 'Remote', 'salary': '$45,000 - $65,000', 'link': 'https://www.linkedin.com/jobs/view/graphic-designer-remote-job-id-1074', 'category': 'Design' },
  { id: 75, 'title': 'Photographer', 'company': 'Studio Lens', 'location': 'Los Angeles, CA', 'salary': '$35,000 - $55,000', 'link': 'https://www.naukri.com/photographer-la-job-id-1075', 'category': 'Creative' },
  { id: 76, 'title': 'Video Editor', 'company': 'Media Production Co.', 'location': 'Remote', 'salary': '$40,000 - $60,000', 'link': 'https://www.linkedin.com/jobs/view/video-editor-remote-job-id-1076', 'category': 'Creative' },
  { id: 77, 'title': 'Animator', 'company': 'Animation Studios', 'location': 'San Francisco, CA', 'salary': '$60,000 - $90,000', 'link': 'https://www.naukri.com/animator-sf-job-id-1077', 'category': 'Creative' },
  { id: 78, 'title': 'Musician', 'company': 'Orchestra / Freelance', 'location': 'Various', 'salary': '$30,000 - $80,000', 'link': 'https://www.linkedin.com/jobs/view/musician-various-job-id-1078', 'category': 'Arts & Culture' },
  { id: 79, 'title': 'Chef', 'company': 'Fine Dining Restaurant', 'location': 'New York, NY', 'salary': '$50,000 - $90,000', 'link': 'https://www.naukri.com/chef-ny-job-id-1079', 'category': 'Hospitality' },
  { id: 80, 'title': 'Hotel Manager', 'company': 'Luxury Hotel Group', 'location': 'Miami, FL', 'salary': '$60,000 - $100,000', 'link': 'https://www.linkedin.com/jobs/view/hotel-manager-miami-job-id-1080', 'category': 'Hospitality' },
  { id: 81, 'title': 'Travel Agent', 'company': 'Global Travel Agency', 'location': 'Remote', 'salary': '$35,000 - $50,000', 'link': 'https://www.naukri.com/travel-agent-remote-job-id-1081', 'category': 'Hospitality' },
  { id: 82, 'title': 'Pilot', 'company': 'Major Airline', 'location': 'Various', 'salary': '$80,000 - $200,000+', 'link': 'https://www.linkedin.com/jobs/view/pilot-various-job-id-1082', 'category': 'Transportation' },
  { id: 83, 'title': 'Flight Attendant', 'company': 'Airline Services', 'location': 'Various', 'salary': '$40,000 - $60,000', 'link': 'https://www.naukri.com/flight-attendant-various-job-id-1083', 'category': 'Transportation' },
  { id: 84, 'title': 'Logistics Manager', 'company': 'Supply Chain Solutions', 'location': 'Atlanta, GA', 'salary': '$65,000 - $90,000', 'link': 'https://www.linkedin.com/jobs/view/logistics-manager-atlanta-job-id-1084', 'category': 'Trades & Logistics' },
  { id: 85, 'title': 'Warehouse Manager', 'company': 'Distribution Center', 'location': 'Dallas, TX', 'salary': '$55,000 - $75,000', 'link': 'https://www.naukri.com/warehouse-manager-dallas-job-id-1085', 'category': 'Trades & Logistics' },
  { id: 86, 'title': 'Truck Driver', 'company': 'Transport Logistics', 'location': 'Regional', 'salary': '$50,000 - $80,000', 'link': 'https://www.linkedin.com/jobs/view/truck-driver-regional-job-id-1086', 'category': 'Transportation' },
  { id: 87, 'title': 'Electrician', 'company': 'Electrical Services Co.', 'location': 'Local', 'salary': '$45,000 - $70,000', 'link': 'https://www.naukri.com/electrician-local-job-id-1087', 'category': 'Trades & Logistics' },
  { id: 88, 'title': 'Plumber', 'company': 'Plumbing Solutions', 'location': 'Local', 'salary': '$40,000 - $65,000', 'link': 'https://www.linkedin.com/jobs/view/plumber-local-job-id-1088', 'category': 'Trades & Logistics' },
  { id: 89, 'title': 'Carpenter', 'company': 'Construction & Renovation', 'location': 'Local', 'salary': '$40,000 - $60,000', 'link': 'https://www.naukri.com/carpenter-local-job-id-1089', 'category': 'Trades & Logistics' },
  { id: 90, 'title': 'Welder', 'company': 'Fabrication Works', 'location': 'Local', 'salary': '$45,000 - $70,000', 'link': 'https://www.linkedin.com/jobs/view/welder-local-job-id-1090', 'category': 'Trades & Logistics' },
  { id: 91, 'title': 'Automotive Technician', 'company': 'Car Repair Shop', 'location': 'Local', 'salary': '$40,000 - $60,000', 'link': 'https://www.naukri.com/automotive-technician-local-job-id-1091', 'category': 'Trades & Logistics' },
  { id: 92, 'title': 'Dental Assistant', 'company': 'Dental Clinic', 'location': 'Local', 'salary': '$30,000 - $45,000', 'link': 'https://www.linkedin.com/jobs/view/dental-assistant-local-job-id-1092', 'category': 'Healthcare' },
  { id: 93, 'title': 'Medical Assistant', 'company': 'Medical Practice', 'location': 'Local', 'salary': '$30,000 - $45,000', 'link': 'https://www.naukri.com/medical-assistant-local-job-id-1093', 'category': 'Healthcare' },
  { id: 94, 'title': 'Paralegal', 'company': 'Law Firm', 'location': 'New York, NY', 'salary': '$50,000 - $70,000', 'link': 'https://www.linkedin.com/jobs/view/paralegal-ny-job-id-1094', 'category': 'Legal' },
  { id: 95, 'title': 'Legal Assistant', 'company': 'Legal Services', 'location': 'Los Angeles, CA', 'salary': '$40,000 - $55,000', 'link': 'https://www.naukri.com/legal-assistant-la-job-id-1095', 'category': 'Legal' },
  { id: 96, 'title': 'Police Officer', 'company': 'City Police Department', 'location': 'Local', 'salary': '$50,000 - $80,000', 'link': 'https://www.linkedin.com/jobs/view/police-officer-local-job-id-1096', 'category': 'Public Service' },
  { id: 97, 'title': 'Firefighter', 'company': 'Fire Department', 'location': 'Local', 'salary': '$45,000 - $70,000', 'link': 'https://www.naukri.com/firefighter-local-job-id-1097', 'category': 'Public Service' },
  { id: 98, 'title': 'Paramedic', 'company': 'Emergency Medical Services', 'location': 'Local', 'salary': '$40,000 - $60,000', 'link': 'https://www.linkedin.com/jobs/view/paramedic-local-job-id-1098', 'category': 'Healthcare' },
  { id: 99, 'title': 'Social Worker', 'company': 'Community Services', 'location': 'Remote', 'salary': '$45,000 - $65,000', 'link': 'https://www.naukri.com/social-worker-remote-job-id-1099', 'category': 'Public Service' },
  { id: 100, 'title': 'Counselor', 'company': 'Mental Health Clinic', 'location': 'Remote', 'salary': '$50,000 - $75,000', 'link': 'https://www.linkedin.com/jobs/view/counselor-remote-job-id-1100', 'category': 'Healthcare' },
  { id: 101, 'title': 'Software Tester', 'company': 'QA Solutions', 'location': 'Bengaluru, India', 'salary': '₹4,00,000 - ₹7,00,000', 'link': 'https://www.naukri.com/software-tester-jobs-in-bengaluru-1101', 'category': 'Technology' },
  { id: 102, 'title': 'Data Entry Operator', 'company': 'Data Services Pvt. Ltd.', 'location': 'Mumbai, India', 'salary': '₹2,00,000 - ₹3,50,000', 'link': 'https://www.naukri.com/data-entry-operator-jobs-in-mumbai-1102', 'category': 'Business' },
  { id: 103, 'title': 'Marketing Executive', 'company': 'AdVantage Marketing', 'location': 'Delhi, India', 'salary': '₹3,00,000 - ₹5,00,000', 'link': 'https://www.linkedin.com/jobs/view/marketing-executive-delhi-job-id-1103', 'category': 'Marketing' },
  { id: 104, 'title': 'Financial Accountant', 'company': 'AccuFin Solutions', 'location': 'Chennai, India', 'salary': '₹3,50,000 - ₹6,00,000', 'link': 'https://www.naukri.com/financial-accountant-jobs-in-chennai-1104', 'category': 'Finance' },
  { id: 105, 'title': 'HR Executive', 'company': 'Talent Hub India', 'location': 'Pune, India', 'salary': '₹2,80,000 - ₹4,50,000', 'link': 'https://www.linkedin.com/jobs/view/hr-executive-pune-job-id-1105', 'category': 'HR' },
];


// Main App Component
function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [userId, setUserId] = useState(''); // State to hold the user ID

  // Firebase setup and authentication (placeholders)
  useEffect(() => {
    const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
    const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {};

    // TODO: Initialize Firebase App and Firestore here
    // const app = initializeApp(firebaseConfig);
    // const db = getFirestore(app);
    // const auth = getAuth(app);

    // TODO: Implement authentication
    // if (typeof __initial_auth_token !== 'undefined') {
    //   signInWithCustomToken(auth, __initial_auth_token)
    //     .then((userCredential) => {
    //       setUserId(userCredential.user.uid);
    //       console.log("Signed in with custom token:", userCredential.user.uid);
    //     })
    //     .catch((error) => {
    //       console.error("Error signing in with custom token:", error);
    //       signInAnonymously(auth)
    //         .then((userCredential) => {
    //           setUserId(userCredential.user.uid);
    //           console.log("Signed in anonymously:", userCredential.user.uid);
    //         })
    //         .catch((anonError) => console.error("Error signing in anonymously:", anonError));
    //     });
    // } else {
    //   signInAnonymously(auth)
    //     .then((userCredential) => {
    //       setUserId(userCredential.user.uid);
    //       console.log("Signed in anonymously:", userCredential.user.uid);
    //     })
    //     .catch((anonError) => console.error("Error signing in anonymously:", anonError));
    // }

    // Mock userId for demonstration
    setUserId('user-mock-12345');

  }, []);

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
    setDrawerOpen(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard userId={userId} navigateTo={navigateTo} />; // Pass navigateTo prop
      case 'assessment':
        return <Assessment />;
      case 'career-discovery':
        return <CareerDiscovery />;
      case 'learning-hub':
        return <LearningHub />;
      case 'job-matching':
        return <JobMatching />;
      default:
        return <Dashboard userId={userId} navigateTo={navigateTo} />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <div className="min-h-screen bg-gray-100 flex flex-col">
        {/* App Bar */}
        <AppBar position="static" color="primary" className="shadow-md">
          <Toolbar className="flex justify-between items-center px-4 sm:px-6 lg:px-8">
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={toggleDrawer(true)}
              className="mr-2 md:hidden"
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" component="div" className="flex-grow text-white">
              Aspirely Advisory AI
            </Typography>
            <div className="hidden md:flex space-x-4">
              <Button color="inherit" onClick={() => navigateTo('dashboard')} startIcon={<DashboardIcon />}>
                Dashboard
              </Button>
              <Button color="inherit" onClick={() => navigateTo('assessment')} startIcon={<AssessmentIcon />}>
                Assessment
              </Button>
              <Button color="inherit" onClick={() => navigateTo('career-discovery')} startIcon={<SearchIcon />}>
                Career Discovery
              </Button>
              <Button color="inherit" onClick={() => navigateTo('learning-hub')} startIcon={<SchoolIcon />}>
                Learning Hub
              </Button>
              <Button color="inherit" onClick={() => navigateTo('job-matching')} startIcon={<WorkIcon />}>
                Job Matching
              </Button>
            </div>
          </Toolbar>
        </AppBar>

        {/* Mobile Drawer */}
        <Drawer
          anchor="left"
          open={drawerOpen}
          onClose={toggleDrawer(false)}
        >
          <Box
            sx={{ width: 250 }}
            role="presentation"
            onClick={toggleDrawer(false)}
            onKeyDown={toggleDrawer(false)}
          >
            <List>
              <ListItem button onClick={() => navigateTo('dashboard')}>
                <DashboardIcon className="mr-2" />
                <ListItemText primary="Dashboard" />
              </ListItem>
              <ListItem button onClick={() => navigateTo('assessment')}>
                <AssessmentIcon className="mr-2" />
                <ListItemText primary="Assessment" />
              </ListItem>
              <ListItem button onClick={() => navigateTo('career-discovery')}>
                <SearchIcon className="mr-2" />
                <ListItemText primary="Career Discovery" />
              </ListItem>
              <ListItem button onClick={() => navigateTo('learning-hub')}>
                <SchoolIcon className="mr-2" />
                <ListItemText primary="Learning Hub" />
              </ListItem>
              <ListItem button onClick={() => navigateTo('job-matching')}>
                <WorkIcon className="mr-2" />
                <ListItemText primary="Job Matching" />
              </ListItem>
            </List>
          </Box>
        </Drawer>

        {/* Main Content Area */}
        <Container maxWidth="lg" className="flex-grow py-8 px-4 sm:px-6 lg:px-8">
          {renderPage()}
        </Container>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-4 text-center mt-auto">
          <Typography variant="body2">
            &copy; {new Date().getFullYear()} Aspirely Advisory AI. All rights reserved.
          </Typography>
        </footer>
      </div>
    </ThemeProvider>
  );
}

// Dashboard Component
const Dashboard = ({ userId, navigateTo }) => { // Receive navigateTo prop
  const [userName, setUserName] = useState('Aspiring Professional'); // Mock user name

  // TODO: Fetch user data from Firestore based on userId
  // useEffect(() => {
  //   if (userId) {
  //     const userDocRef = doc(db, `artifacts/${appId}/users/${userId}/profile`, 'userProfile');
  //     onSnapshot(userDocRef, (docSnap) => {
  //       if (docSnap.exists()) {
  //         setUserName(docSnap.data().name || 'Aspiring Professional');
  //       }
  //     });
  //   }
  // }, [userId]);

  return (
    <Paper className="p-6 md:p-8">
      <Typography variant="h4" gutterBottom className="mb-6 text-center md:text-left">
        Welcome, {userName}!
      </Typography>
      <Typography variant="h6" className="mb-4 text-primary-main">
        Your Personalized Dashboard
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Overall Progress
              </Typography>
              <LinearProgress variant="determinate" value={75} className="mb-4" />
              <Typography variant="body2" color="textSecondary">
                You're 75% through your career exploration journey. Keep up the great work!
              </Typography>
              <ResponsiveContainer width="100%" height={200} className="mt-4">
                <LineChart data={mockProgressData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="progress" stroke="#FF5722" strokeWidth={2} dot={{ r: 6, fill: '#4CAF50' }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Links
              </Typography>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button variant="contained" color="primary" fullWidth onClick={() => navigateTo('assessment')}>
                  Start Assessment
                </Button>
                <Button variant="outlined" color="primary" fullWidth onClick={() => navigateTo('career-discovery')}>
                  Explore Careers
                </Button>
                <Button variant="outlined" color="primary" fullWidth onClick={() => navigateTo('learning-hub')}>
                  Find Courses
                </Button>
                <Button variant="outlined" color="primary" fullWidth onClick={() => navigateTo('job-matching')}>
                  Apply for Jobs
                </Button>
              </div>
              <Box className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <Typography variant="body1" className="font-semibold text-blue-800">
                  Your User ID:
                </Typography>
                <Typography variant="body2" className="break-all text-blue-700">
                  {userId || 'Loading User ID...'}
                </Typography>
                <Typography variant="caption" className="text-blue-600 mt-1 block">
                  Share this ID for collaborative features (if implemented).
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Paper>
  );
};

// Assessment Module Component
const Assessment = () => {
  const [personality, setPersonality] = useState('');
  const [skills, setSkills] = useState([]);
  const [interests, setInterests] = useState('');
  const [workStyle, setWorkStyle] = useState('');
  const [values, setValues] = useState('');

  const handleSkillChange = (event) => {
    const { value, checked } = event.target;
    setSkills(prevSkills =>
      checked ? [...prevSkills, value] : prevSkills.filter(skill => skill !== value)
    );
  };

  const handleSubmit = () => {
    // TODO: Integrate with backend API for assessment submission
    console.log('Assessment Submitted:', { personality, skills, interests, workStyle, values });
    // In a real app, this would be a more user-friendly message, e.g., a Material-UI Snackbar
    // alert('Assessment submitted! (This is a placeholder. Data would be sent to backend.)');
  };

  return (
    <Paper className="p-6 md:p-8">
      <Typography variant="h4" gutterBottom className="mb-6 text-center md:text-left">
        Assessment Module
      </Typography>
      <Typography variant="body1" className="mb-6 text-gray-700">
        Complete these assessments to help us understand your profile better and provide personalized recommendations.
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>Personality Assessment</Typography>
              <FormControl component="fieldset" className="w-full">
                <FormLabel component="legend">How would you describe yourself?</FormLabel>
                <RadioGroup
                  aria-label="personality"
                  name="personality"
                  value={personality}
                  onChange={(e) => setPersonality(e.target.value)}
                >
                  <FormControlLabel value="extrovert" control={<Radio />} label="Extrovert" />
                  <FormControlLabel value="introvert" control={<Radio />} label="Introvert" />
                  <FormControlLabel value="ambivert" control={<Radio />} label="Ambivert" />
                </RadioGroup>
              </FormControl>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>Skills Evaluation</Typography>
              <FormLabel component="legend">Select your key skills:</FormLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {['Problem Solving', 'Communication', 'Teamwork', 'Leadership', 'Critical Thinking', 'Technical Skills', 'Creativity', 'Adaptability'].map(skill => (
                  <FormControlLabel
                    key={skill}
                    control={<Checkbox checked={skills.includes(skill)} onChange={handleSkillChange} value={skill} />}
                    label={skill}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>Interest Mapping</Typography>
              <TextField
                label="What are your main interests and hobbies?"
                multiline
                rows={4}
                fullWidth
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                variant="outlined"
                className="mb-4"
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>Work Style Analysis</Typography>
              <FormControl fullWidth>
                <InputLabel>Preferred Work Environment</InputLabel>
                <Select
                  value={workStyle}
                  label="Preferred Work Environment"
                  onChange={(e) => setWorkStyle(e.target.value)}
                >
                  <MenuItem value=""><em>None</em></MenuItem>
                  <MenuItem value="independent">Independent / Autonomous</MenuItem>
                  <MenuItem value="collaborative">Collaborative / Team-oriented</MenuItem>
                  <MenuItem value="structured">Structured / Rule-based</MenuItem>
                  <MenuItem value="flexible">Flexible / Dynamic</MenuItem>
                </Select>
              </FormControl>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>Values and Motivation Assessment</Typography>
              <TextField
                label="What drives you in your career? (e.g., impact, growth, stability)"
                multiline
                rows={4}
                fullWidth
                value={values}
                onChange={(e) => setValues(e.target.value)}
                variant="outlined"
                className="mb-4"
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} className="text-center">
          <Button variant="contained" color="primary" size="large" onClick={handleSubmit}>
            Submit Assessment
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

// Career Discovery Engine Component
const CareerDiscovery = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCareers, setFilteredCareers] = useState([]);
  const [llmResponse, setLlmResponse] = useState('');
  const [loadingLlm, setLoadingLlm] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');

  const mockCareerRecommendations = [
    {
      id: 1,
      title: 'Data Scientist',
      description: 'Analyzes complex data to extract insights and inform business decisions.',
      industry: 'Technology',
      salary: '$100,000 - $150,000',
      growth: 'High',
      workLife: 'Moderate',
      skillsNeeded: ['Python', 'R', 'Machine Learning', 'Statistics'],
      trends: ['Big Data', 'AI/ML Integration']
    },
    {
      id: 2,
      title: 'UX/UI Designer',
      description: 'Designs user-friendly and aesthetically pleasing interfaces for digital products.',
      industry: 'Design',
      salary: '$80,000 - $120,000',
      growth: 'High',
      workLife: 'Good',
      skillsNeeded: ['Figma', 'Sketch', 'User Research', 'Prototyping'],
      trends: ['Voice UI', 'AR/VR Interfaces']
    },
    {
      id: 3,
      title: 'Cloud Architect',
      description: 'Designs and implements cloud infrastructure solutions for organizations.',
      industry: 'IT/Cloud Computing',
      salary: '$120,000 - $180,000',
      growth: 'Very High',
      workLife: 'Moderate to High',
      skillsNeeded: ['AWS', 'Azure', 'GCP', 'Networking'],
      trends: ['Serverless Computing', 'Multi-cloud Strategies']
    },
    {
      id: 4,
      title: 'Environmental Consultant',
      description: 'Advises organizations on environmental policies, regulations, and sustainable practices.',
      industry: 'Environmental Services',
      salary: '$60,000 - $90,000',
      growth: 'Moderate',
      workLife: 'Good',
      skillsNeeded: ['Environmental Science', 'Policy Analysis', 'Report Writing'],
      trends: ['Green Energy', 'Circular Economy']
    },
  ];

  useEffect(() => {
    // Simulate AI-powered recommendations based on mock assessment data
    // In a real app, this would involve calling a backend API that uses TensorFlow.js
    // to process user assessment data and provide tailored recommendations.
    setFilteredCareers(mockCareerRecommendations);
  }, []);

  const handleSearch = () => {
    const lowerCaseQuery = searchQuery.toLowerCase();
    const filtered = mockCareerRecommendations.filter(career =>
      career.title.toLowerCase().includes(lowerCaseQuery) ||
      career.description.toLowerCase().includes(lowerCaseQuery) ||
      career.industry.toLowerCase().includes(lowerCaseQuery) ||
      career.skillsNeeded.some(skill => skill.toLowerCase().includes(lowerCaseQuery))
    );
    setFilteredCareers(filtered);
  };

  const handleExplainCareer = async (careerTitle, careerDescription) => {
    setLoadingLlm(true);
    setLlmResponse('');
    setModalTitle(`Explaining: ${careerTitle}`);
    setOpenModal(true);

    try {
      const prompt = `Provide a detailed explanation of the career "${careerTitle}". Include typical daily tasks, essential soft skills, common challenges, and a brief outlook on its future. Keep the response concise, around 200 words.`;
      let chatHistory = [];
      chatHistory.push({ role: "user", parts: [{ text: prompt }] });
      const payload = { contents: chatHistory };
      const apiKey = ""; // If you want to use models other than gemini-2.0-flash or imagen-3.0-generate-002, provide an API key here. Otherwise, leave this as-is.
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (result.candidates && result.candidates.length > 0 &&
        result.candidates[0].content && result.candidates[0].content.parts &&
        result.candidates[0].content.parts.length > 0) {
        const text = result.candidates[0].content.parts[0].text;
        setLlmResponse(text);
      } else {
        setLlmResponse("Could not generate explanation. Please try again.");
      }
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      setLlmResponse("Failed to connect to AI. Please check your network or try again later.");
    } finally {
      setLoadingLlm(false);
    }
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setLlmResponse('');
    setModalTitle('');
  };


  return (
    <Paper className="p-6 md:p-8">
      <Typography variant="h4" gutterBottom className="mb-6 text-center md:text-left">
        Career Discovery Engine
      </Typography>
      <Typography variant="body1" className="mb-6 text-gray-700">
        Explore AI-powered career path recommendations, industry insights, and detailed career information.
      </Typography>

      <Box className="mb-6 flex flex-col sm:flex-row gap-4">
        <TextField
          label="Search Careers (e.g., Data Science, Design)"
          variant="outlined"
          fullWidth
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={(e) => { if (e.key === 'Enter') handleSearch(); }}
        />
        <Button variant="contained" color="primary" onClick={handleSearch} className="sm:w-auto">
          Search
        </Button>
      </Box>

      <Grid container spacing={4}>
        {filteredCareers.length > 0 ? (
          filteredCareers.map(career => (
            <Grid item xs={12} sm={6} md={4} key={career.id}>
              <Card className="p-4 h-full flex flex-col">
                <CardContent className="flex-grow">
                  <Typography variant="h6" gutterBottom className="text-primary-main">
                    {career.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" className="mb-2">
                    {career.description}
                  </Typography>
                  <div className="mt-4 space-y-2">
                    <Typography variant="body2">
                      <strong>Industry:</strong> {career.industry}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Salary Expectation:</strong> {career.salary}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Growth Potential:</strong> <span className={`font-semibold ${career.growth === 'Very High' ? 'text-green-600' : career.growth === 'High' ? 'text-green-500' : 'text-yellow-600'}`}>{career.growth}</span>
                    </Typography>
                    <Typography variant="body2">
                      <strong>Work-Life Balance:</strong> {career.workLife}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Key Skills:</strong> {career.skillsNeeded.join(', ')}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Current Trends:</strong> {career.trends.join(', ')}
                    </Typography>
                  </div>
                </CardContent>
                <Box className="mt-4 text-right flex justify-end space-x-2">
                  <Button variant="outlined" size="small">
                    Learn More
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    size="small"
                    onClick={() => handleExplainCareer(career.title, career.description)}
                    disabled={loadingLlm}
                  >
                    ✨ Explain Career
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))
        ) : (
          <Grid item xs={12}>
            <Typography variant="body1" className="text-center text-gray-600">
              No career recommendations found. Try adjusting your search or completing your assessment!
            </Typography>
          </Grid>
        )}
      </Grid>

      {/* LLM Response Modal */}
      <Dialog open={openModal} onClose={handleCloseModal} maxWidth="md" fullWidth>
        <DialogTitle>{modalTitle}</DialogTitle>
        <DialogContent dividers>
          {loadingLlm ? (
            <Box className="flex justify-center items-center h-32">
              <LinearProgress className="w-full" />
              <Typography className="ml-4">Generating explanation...</Typography>
            </Box>
          ) : (
            <Typography variant="body1" component="div" sx={{ whiteSpace: 'pre-wrap' }}>
              {llmResponse}
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

// Learning Hub Component
const LearningHub = () => {
  const [learningProgress, setLearningProgress] = useState(60); // Mock progress
  const [courseSearchQuery, setCourseSearchQuery] = useState('');
  const [selectedCourseCategory, setSelectedCourseCategory] = useState('All'); // New state for category filter
  const [filteredCourses, setFilteredCourses] = useState(mockCourseRecommendations); // Initialize with all courses

  const [llmResponse, setLlmResponse] = useState('');
  const [loadingLlm, setLoadingLlm] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');

  // List of unique categories for courses
  const courseCategories = ['All', ...new Set(mockCourseRecommendations.map(course => course.category))].sort();

  // Filter courses based on search query and selected category
  useEffect(() => {
    const lowerCaseQuery = courseSearchQuery.toLowerCase();
    const filtered = mockCourseRecommendations.filter(course => {
      const matchesSearch =
        course.title.toLowerCase().includes(lowerCaseQuery) ||
        course.platform.toLowerCase().includes(lowerCaseQuery) ||
        course.description.toLowerCase().includes(lowerCaseQuery);
      const matchesCategory =
        selectedCourseCategory === 'All' || course.category === selectedCourseCategory;
      return matchesSearch && matchesCategory;
    });
    setFilteredCourses(filtered);
  }, [courseSearchQuery, selectedCourseCategory]); // Re-filter when search query or category changes


  const handleGeneratePath = () => {
    // TODO: Call backend API to generate custom learning path based on skill gaps
    // In a real app, this would be a more user-friendly message, e.g., a Material-UI Snackbar
    // alert('Generating custom learning path... (This is a placeholder)');
  };

  const handleGetPersonalizedCourseIdeas = async () => {
    setLoadingLlm(true);
    setLlmResponse('');
    setModalTitle('Personalized Course Ideas');
    setOpenModal(true);

    // Mock user profile data for the prompt (in a real app, this would come from the assessment component)
    const userSkills = "Python, Data Analysis, Communication";
    const userInterests = "Artificial Intelligence, Finance, Project Management";
    const userGoal = "become a Data Scientist";

    try {
      const prompt = `Based on a user with skills in ${userSkills}, interests in ${userInterests}, and a goal to ${userGoal}, suggest 5-7 relevant online courses or learning topics. For each suggestion, briefly explain why it's a good fit. Format as a numbered list.`;
      let chatHistory = [];
      chatHistory.push({ role: "user", parts: [{ text: prompt }] });
      const payload = { contents: chatHistory };
      const apiKey = "";
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (result.candidates && result.candidates.length > 0 &&
        result.candidates[0].content && result.candidates[0].content.parts &&
        result.candidates[0].content.parts.length > 0) {
        const text = result.candidates[0].content.parts[0].text;
        setLlmResponse(text);
      } else {
        setLlmResponse("Could not generate course ideas. Please try again.");
      }
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      setLlmResponse("Failed to connect to AI. Please check your network or try again later.");
    } finally {
      setLoadingLlm(false);
    }
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setLlmResponse('');
    setModalTitle('');
  };


  return (
    <Paper className="p-6 md:p-8">
      <Typography variant="h4" gutterBottom className="mb-6 text-center md:text-left">
        Learning Hub
      </Typography>
      <Typography variant="body1" className="mb-6 text-gray-700">
        Discover curated courses, identify skill gaps, and track your learning progress.
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Your Learning Progress
              </Typography>
              <LinearProgress variant="determinate" value={learningProgress} className="mb-4" />
              <Typography variant="body2" color="textSecondary">
                You've completed {learningProgress}% of your recommended learning path.
              </Typography>
              <Button variant="outlined" color="primary" className="mt-4">
                View Detailed Progress
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Skill Gap Analysis & Path Generation
              </Typography>
              <Typography variant="body2" className="mb-4">
                Based on your assessments, we can identify skills you need to develop for your desired career paths.
              </Typography>
              <Button variant="contained" color="primary" onClick={handleGeneratePath}>
                Generate Custom Learning Path
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={handleGetPersonalizedCourseIdeas}
                disabled={loadingLlm}
                className="mt-4 ml-4"
              >
                ✨ Get Personalized Course Ideas
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h5" gutterBottom className="mt-6 mb-4 text-center md:text-left text-primary-main">
            Curated Course Recommendations
          </Typography>
          {/* Course Search and Category Filter */}
          <Box className="mb-6 flex flex-col sm:flex-row gap-4 items-center">
            <TextField
              label="Search Courses (e.g., Python, Marketing)"
              variant="outlined"
              fullWidth
              value={courseSearchQuery}
              onChange={(e) => setCourseSearchQuery(e.target.value)}
              onKeyPress={(e) => { if (e.key === 'Enter') setCourseSearchQuery(e.target.value); }}
            />
            <FormControl variant="outlined" sx={{ minWidth: 180, width: { xs: '100%', sm: 'auto' } }}>
              <InputLabel id="course-category-label">Category</InputLabel>
              <Select
                labelId="course-category-label"
                value={selectedCourseCategory}
                onChange={(e) => setSelectedCourseCategory(e.target.value)}
                label="Category"
              >
                {courseCategories.map(category => (
                  <MenuItem key={category} value={category}>{category}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button variant="contained" color="primary" onClick={() => { /* Trigger useEffect by state change */ setCourseSearchQuery(courseSearchQuery); setSelectedCourseCategory(selectedCourseCategory); }} className="sm:w-auto">
              Search
            </Button>
          </Box>
          <Grid container spacing={3}>
            {filteredCourses.length > 0 ? (
              filteredCourses.map(course => (
                <Grid item xs={12} sm={6} md={4} key={course.id}>
                  <Card className="p-4 h-full flex flex-col">
                    <CardContent className="flex-grow">
                      <Typography variant="h6" className="text-secondary-main">
                        {course.title}
                      </Typography>
                      <Typography variant="body2" color="textSecondary" className="mb-2">
                        Platform: {course.platform}
                      </Typography>
                      <Typography variant="body2" className="text-gray-700">
                        {course.description}
                      </Typography>
                      <Typography variant="body2" className="text-gray-600 mt-2">
                        <strong className="text-primary-main">Category:</strong> {course.category}
                      </Typography>
                    </CardContent>
                    <Box className="mt-4 text-right">
                      <Button variant="contained" size="small" href={course.link} target="_blank" rel="noopener noreferrer">
                        View Course
                      </Button>
                    </Box>
                  </Card>
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Typography variant="body1" className="text-center text-gray-600">
                  No courses found matching your criteria.
                </Typography>
              </Grid>
            )}
          </Grid>
        </Grid>

        <Grid item xs={12}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Certification Recommendations
              </Typography>
              <Typography variant="body2" className="mb-4">
                Boost your profile with industry-recognized certifications.
              </Typography>
              <List>
                <ListItem>
                  <ListItemText primary="Google Professional Data Engineer Certification" secondary="Recommended for Data Science path" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="AWS Certified Solutions Architect – Associate" secondary="Recommended for Cloud Architect path" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="PMP (Project Management Professional) Certification" secondary="Recommended for Project Management roles" />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* LLM Response Modal */}
      <Dialog open={openModal} onClose={handleCloseModal} maxWidth="md" fullWidth>
        <DialogTitle>{modalTitle}</DialogTitle>
        <DialogContent dividers>
          {loadingLlm ? (
            <Box className="flex justify-center items-center h-32">
              <LinearProgress className="w-full" />
              <Typography className="ml-4">Generating ideas...</Typography>
            </Box>
          ) : (
            <Typography variant="body1" component="div" sx={{ whiteSpace: 'pre-wrap' }}>
              {llmResponse}
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

// Job Matching System Component
const JobMatching = () => {
  const [jobSearchQuery, setJobSearchQuery] = useState('');
  const [selectedJobCategory, setSelectedJobCategory] = useState('All'); // New state for category filter
  const [filteredJobs, setFilteredJobs] = useState(mockJobRecommendations); // Initialize with all jobs

  const [llmResponse, setLlmResponse] = useState('');
  const [loadingLlm, setLoadingLlm] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');

  // List of unique categories for jobs
  const jobCategories = ['All', ...new Set(mockJobRecommendations.map(job => job.category))].sort();

  // Filter jobs based on search query and selected category
  useEffect(() => {
    const lowerCaseQuery = jobSearchQuery.toLowerCase();
    const filtered = mockJobRecommendations.filter(job => {
      const matchesSearch =
        job.title.toLowerCase().includes(lowerCaseQuery) ||
        job.company.toLowerCase().includes(lowerCaseQuery) ||
        job.location.toLowerCase().includes(lowerCaseQuery);
      const matchesCategory =
        selectedJobCategory === 'All' || job.category === selectedJobCategory;
      return matchesSearch && matchesCategory;
    });
    setFilteredJobs(filtered);
  }, [jobSearchQuery, selectedJobCategory]); // Re-filter when search query or category changes


  const handleResumeUpload = () => {
    // TODO: Implement resume upload and optimization logic (backend integration)
    // In a real app, this would be a more user-friendly message, e.g., a Material-UI Snackbar
    // alert('Resume upload and optimization feature coming soon! (Placeholder)');
  };

  const handleDraftCoverLetter = async (jobTitle, companyName) => {
    setLoadingLlm(true);
    setLlmResponse('');
    setModalTitle(`Drafting Cover Letter for ${jobTitle} at ${companyName}`);
    setOpenModal(true);

    // Mock user details for the cover letter prompt
    const userName = "Your Name"; // In a real app, this would come from user profile
    const userSkills = "problem-solving, data analysis, project management"; // From user assessment
    const userExperience = "2 years in tech industry, successfully led 3 projects"; // From user resume/profile

    try {
      const prompt = `Draft a concise cover letter for a ${jobTitle} position at ${companyName}. The applicant's name is ${userName}. Highlight skills such as ${userSkills} and experience including ${userExperience}. Keep it professional and under 250 words.`;
      let chatHistory = [];
      chatHistory.push({ role: "user", parts: [{ text: prompt }] });
      const payload = { contents: chatHistory };
      const apiKey = "";
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (result.candidates && result.candidates.length > 0 &&
        result.candidates[0].content && result.candidates[0].content.parts &&
        result.candidates[0].content.parts.length > 0) {
        const text = result.candidates[0].content.parts[0].text;
        setLlmResponse(text);
      } else {
        setLlmResponse("Could not draft cover letter. Please try again.");
      }
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      setLlmResponse("Failed to connect to AI. Please check your network or try again later.");
    } finally {
      setLoadingLlm(false);
    }
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setLlmResponse('');
    setModalTitle('');
  };

  return (
    <Paper className="p-6 md:p-8">
      <Typography variant="h4" gutterBottom className="mb-6 text-center md:text-left">
        Job Matching System
      </Typography>
      <Typography variant="body1" className="mb-6 text-gray-700">
        Find personalized job recommendations, build your resume, and track your applications.
      </Typography>

      <Box className="mb-6 flex flex-col sm:flex-row gap-4 items-center">
        <TextField
          label="Search Jobs (e.g., Software Engineer, Remote)"
          variant="outlined"
          fullWidth
          value={jobSearchQuery}
          onChange={(e) => setJobSearchQuery(e.target.value)}
          onKeyPress={(e) => { if (e.key === 'Enter') setJobSearchQuery(e.target.value); }}
        />
        <FormControl variant="outlined" sx={{ minWidth: 180, width: { xs: '100%', sm: 'auto' } }}>
          <InputLabel id="job-category-label">Category</InputLabel>
          <Select
            labelId="job-category-label"
            value={selectedJobCategory}
            onChange={(e) => setSelectedJobCategory(e.target.value)}
            label="Category"
          >
            {jobCategories.map(category => (
              <MenuItem key={category} value={category}>{category}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button variant="contained" color="primary" onClick={() => { /* Trigger useEffect by state change */ setJobSearchQuery(jobSearchQuery); setSelectedJobCategory(selectedJobCategory); }} className="sm:w-auto">
          Search
        </Button>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Typography variant="h5" gutterBottom className="mt-6 mb-4 text-center md:text-left text-primary-main">
            AI-Powered Job Recommendations
          </Typography>
          <Grid container spacing={3}>
            {filteredJobs.length > 0 ? (
              filteredJobs.map(job => (
                <Grid item xs={12} sm={6} md={4} key={job.id}>
                  <Card className="p-4 h-full flex flex-col">
                    <CardContent className="flex-grow">
                      <Typography variant="h6" className="text-secondary-main">
                        {job.title}
                      </Typography>
                      <Typography variant="body2" color="textSecondary" className="mb-1">
                        {job.company} - {job.location}
                      </Typography>
                      <Typography variant="body2" className="text-gray-700">
                        Salary: {job.salary}
                      </Typography>
                      <Typography variant="body2" className="text-gray-600 mt-2">
                        <strong className="text-primary-main">Category:</strong> {job.category}
                      </Typography>
                    </CardContent>
                    <Box className="mt-4 text-right flex justify-end space-x-2">
                      <Button variant="contained" size="small" href={job.link} target="_blank" rel="noopener noreferrer">
                        View Job
                      </Button>
                      <Button
                        variant="contained"
                        color="secondary"
                        size="small"
                        onClick={() => handleDraftCoverLetter(job.title, job.company)}
                        disabled={loadingLlm}
                      >
                        ✨ Draft Cover Letter
                      </Button>
                    </Box>
                  </Card>
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Typography variant="body1" className="text-center text-gray-600">
                  No job recommendations found matching your criteria.
                </Typography>
              </Grid>
            )}
          </Grid>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Resume Builder & Optimizer
              </Typography>
              <Typography variant="body2" className="mb-4">
                Create a professional resume or optimize your existing one for specific job applications.
              </Typography>
              <Button variant="contained" color="primary" onClick={handleResumeUpload}>
                Upload / Build Resume
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Interview Preparation Resources
              </Typography>
              <Typography variant="body2" className="mb-4">
                Access guides, mock interviews, and tips to ace your job interviews.
              </Typography>
              <Button variant="outlined" color="primary">
                Access Resources
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card className="p-4">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Application Tracking System
              </Typography>
              <Typography variant="body2" className="mb-4">
                Keep track of all your job applications, their status, and follow-ups.
              </Typography>
              <Button variant="outlined" color="primary">
                View Applications
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* LLM Response Modal */}
      <Dialog open={openModal} onClose={handleCloseModal} maxWidth="md" fullWidth>
        <DialogTitle>{modalTitle}</DialogTitle>
        <DialogContent dividers>
          {loadingLlm ? (
            <Box className="flex justify-center items-center h-32">
              <LinearProgress className="w-full" />
              <Typography className="ml-4">Generating response...</Typography>
            </Box>
          ) : (
            <Typography variant="body1" component="div" sx={{ whiteSpace: 'pre-wrap' }}>
              {llmResponse}
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default App;
