/**
 * StudyNotion — Database Seed Script
 * =====================================
 * Creates: 6 Categories + 1 Instructor + 6 Courses (with Sections & Subsections)
 *
 * HOW TO RUN:
 *   1. Copy this file into your /server folder
 *   2. Make sure your .env has MONGODB_URL filled in
 *   3. cd server
 *   4. node seed.js
 *
 * Instructor login:
 *   Email   → instructor@studynotion.com
 *   Password → Instructor@123
 */

require("dotenv").config()
const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const User       = require("./models/User")
const Profile    = require("./models/Profile")
const Category   = require("./models/Category")
const Course     = require("./models/Course")
const Section    = require("./models/Section")
const SubSection = require("./models/Subsection")

// ─── MongoDB connect ─────────────────────────────────────────────────────────
async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URL)
  console.log("✅  MongoDB connected")
}

// ─── Categories ──────────────────────────────────────────────────────────────
const CATEGORIES = [
  { name: "Web Development",   description: "Build modern websites and web apps using HTML, CSS, JavaScript, React, Node.js and more." },
  { name: "Data Science",      description: "Explore data analysis, machine learning and AI to extract insights from complex datasets." },
  { name: "Mobile Development",description: "Create iOS and Android apps using React Native, Flutter and cross-platform frameworks." },
  { name: "Cloud Computing",   description: "Master AWS, Azure and Google Cloud for deploying and scaling production applications." },
  { name: "Cybersecurity",     description: "Learn ethical hacking, penetration testing and how to secure modern applications." },
  { name: "UI/UX Design",      description: "Design beautiful, user-friendly interfaces using Figma and modern design principles." },
]

// ─── Course seed data ────────────────────────────────────────────────────────
const COURSES = [
  {
    courseName: "Complete Web Development Bootcamp",
    courseDescription:
      "Go from zero to full-stack developer. Covers HTML, CSS, JavaScript, ReactJS, Node.js, Express and MongoDB. Build 10 real projects.",
    whatYouWillLearn:
      "Build responsive websites, Master JavaScript ES6+, Create React apps, Build REST APIs with Node.js, Work with MongoDB, Deploy to the cloud",
    price: 4999,
    tag: ["web development", "javascript", "react", "nodejs", "fullstack"],
    instructions: ["No prior experience needed", "A laptop with internet connection"],
    status: "Published",
    categoryName: "Web Development",
    thumbnail: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800&auto=format&fit=crop",
    sections: [
      {
        sectionName: "Introduction to Web Development",
        subsections: [
          { title: "How the Internet Works",               timeDuration: "624",  description: "HTTP, DNS, browsers, servers and clients explained simply." },
          { title: "Setting Up Your Dev Environment",      timeDuration: "495",  description: "Install VS Code, Node.js and essential extensions." },
          { title: "Your First HTML Page",                 timeDuration: "760",  description: "Write your first HTML document — tags, elements and attributes." },
        ],
      },
      {
        sectionName: "HTML & CSS Fundamentals",
        subsections: [
          { title: "HTML5 Semantic Elements",              timeDuration: "930",  description: "header, footer, nav, article, section and why they matter." },
          { title: "CSS Box Model & Flexbox",              timeDuration: "1210", description: "Master margins, padding, borders and Flexbox layouts." },
          { title: "Responsive Design with CSS Grid",      timeDuration: "1135", description: "Build layouts that work on any screen size." },
        ],
      },
      {
        sectionName: "JavaScript Essentials",
        subsections: [
          { title: "Variables, Data Types & Functions",    timeDuration: "860",  description: "var, let, const, strings, arrays, objects and functions." },
          { title: "DOM Manipulation",                     timeDuration: "1325", description: "Select and modify HTML elements, handle events." },
          { title: "Async JS — Promises & Fetch API",      timeDuration: "1530", description: "Callbacks, promises, async/await and calling REST APIs." },
        ],
      },
    ],
  },

  {
    courseName: "Python for Data Science & Machine Learning",
    courseDescription:
      "Master Python, NumPy, Pandas, Matplotlib, Scikit-Learn and TensorFlow. Build real ML models from scratch.",
    whatYouWillLearn:
      "Python from scratch, Data manipulation with Pandas & NumPy, Visualization with Matplotlib, ML with Scikit-Learn, Deep learning with TensorFlow",
    price: 5999,
    tag: ["python", "data science", "machine learning", "AI", "pandas"],
    instructions: ["Basic maths (high school level)", "No programming experience needed"],
    status: "Published",
    categoryName: "Data Science",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
    sections: [
      {
        sectionName: "Python Fundamentals",
        subsections: [
          { title: "Python Installation & Setup",          timeDuration: "550",  description: "Install Python and Jupyter Notebook. Why Python dominates data science." },
          { title: "Python Data Structures",               timeDuration: "1065", description: "Lists, tuples, dicts and sets — when to use each." },
          { title: "Functions & OOP in Python",            timeDuration: "1290", description: "Write reusable code with functions, classes and inheritance." },
        ],
      },
      {
        sectionName: "Data Analysis with Pandas",
        subsections: [
          { title: "Introduction to DataFrames",           timeDuration: "980",  description: "Load, explore and clean datasets with Pandas." },
          { title: "Data Cleaning & Preprocessing",        timeDuration: "1195", description: "Handle missing values, duplicates and outliers." },
        ],
      },
      {
        sectionName: "Machine Learning",
        subsections: [
          { title: "Linear & Logistic Regression",         timeDuration: "1480", description: "Build your first ML models and understand gradient descent." },
          { title: "Decision Trees & Random Forests",      timeDuration: "1215", description: "Ensemble learning, feature importance and overfitting." },
        ],
      },
    ],
  },

  {
    courseName: "React JS — The Complete Guide",
    courseDescription:
      "Master React from scratch. Learn hooks, context API, Redux, React Router and build 5 real-world projects.",
    whatYouWillLearn:
      "React fundamentals, Hooks & context API, Redux Toolkit, React Router, Connecting to REST APIs, Testing React components",
    price: 3999,
    tag: ["react", "javascript", "frontend", "hooks", "redux"],
    instructions: ["Basic JavaScript knowledge required", "HTML & CSS basics needed"],
    status: "Published",
    categoryName: "Web Development",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
    sections: [
      {
        sectionName: "React Fundamentals",
        subsections: [
          { title: "What is React & Why Use It?",          timeDuration: "680",  description: "Virtual DOM, component architecture and React vs vanilla JS." },
          { title: "JSX & Components",                     timeDuration: "870",  description: "Write JSX, create functional components and pass props." },
          { title: "useState & useEffect Hooks",           timeDuration: "1185", description: "Manage state and side effects in functional components." },
        ],
      },
      {
        sectionName: "State Management with Redux",
        subsections: [
          { title: "Redux Toolkit Fundamentals",           timeDuration: "1330", description: "Slices, reducers, actions and the Redux store." },
          { title: "Async Actions with RTK Query",         timeDuration: "1075", description: "Fetch and cache API data without boilerplate." },
        ],
      },
    ],
  },

  {
    courseName: "AWS Cloud Practitioner — Zero to Certified",
    courseDescription:
      "Prepare for the AWS Certified Cloud Practitioner exam. Hands-on labs with EC2, S3, RDS, Lambda, IAM and VPC.",
    whatYouWillLearn:
      "Core AWS services, Deploy on AWS, Cloud pricing, Architect highly available systems, Pass the AWS certification",
    price: 6999,
    tag: ["aws", "cloud", "devops", "certification"],
    instructions: ["No prior cloud experience required", "Create a free AWS account before starting"],
    status: "Published",
    categoryName: "Cloud Computing",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop",
    sections: [
      {
        sectionName: "Cloud Computing Basics",
        subsections: [
          { title: "What is Cloud Computing?",             timeDuration: "800",  description: "IaaS, PaaS, SaaS and why businesses migrate to the cloud." },
          { title: "AWS Global Infrastructure",            timeDuration: "645",  description: "Regions, Availability Zones and Edge Locations." },
        ],
      },
      {
        sectionName: "Core AWS Services",
        subsections: [
          { title: "EC2 — Virtual Servers in the Cloud",   timeDuration: "1695", description: "Launch EC2, configure security groups, connect via SSH." },
          { title: "S3 — Simple Storage Service",          timeDuration: "1110", description: "Create buckets, upload files, host a static website." },
          { title: "IAM — Identity & Access Management",   timeDuration: "1360", description: "Users, groups, roles, policies and least-privilege access." },
        ],
      },
    ],
  },

  {
    courseName: "React Native — Build iOS & Android Apps",
    courseDescription:
      "Build cross-platform mobile apps with React Native and Expo. From setup to App Store deployment — build 3 complete apps.",
    whatYouWillLearn:
      "React Native fundamentals, Navigation, State management, Device APIs, REST API integration, Publish to Google Play & App Store",
    price: 4499,
    tag: ["react native", "mobile", "ios", "android", "expo"],
    instructions: ["JavaScript and React knowledge required", "Expo Go app on your phone"],
    status: "Published",
    categoryName: "Mobile Development",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop",
    sections: [
      {
        sectionName: "Getting Started with React Native",
        subsections: [
          { title: "React Native vs React JS",             timeDuration: "730",  description: "Native components, StyleSheet and how the bridge works." },
          { title: "Setting Up Expo Environment",          timeDuration: "595",  description: "Install Expo CLI, create and run your first project." },
          { title: "Core Components — View, Text, Image",  timeDuration: "990",  description: "Essential components and how Flexbox works in mobile." },
        ],
      },
      {
        sectionName: "Navigation & Device APIs",
        subsections: [
          { title: "Stack & Tab Navigation",               timeDuration: "1220", description: "Multi-screen navigation with React Navigation." },
          { title: "Camera, Location & Notifications",     timeDuration: "1125", description: "Access device hardware using Expo APIs." },
        ],
      },
    ],
  },

  {
    courseName: "Ethical Hacking & Penetration Testing",
    courseDescription:
      "Learn cybersecurity from a hacker's perspective. Master penetration testing, network security and vulnerability assessment.",
    whatYouWillLearn:
      "Penetration testing methodology, Network scanning, Web app security & OWASP Top 10, Exploit development, Writing security reports",
    price: 7999,
    tag: ["cybersecurity", "ethical hacking", "penetration testing", "kali linux"],
    instructions: ["Basic networking knowledge helpful", "Must use knowledge legally and ethically only"],
    status: "Published",
    categoryName: "Cybersecurity",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop",
    sections: [
      {
        sectionName: "Introduction to Cybersecurity",
        subsections: [
          { title: "What is Ethical Hacking?",             timeDuration: "855",  description: "Legal framework, black/white/grey hat and bug bounties." },
          { title: "Setting Up Kali Linux Lab",            timeDuration: "1050", description: "Install Kali on VirtualBox for a safe practice environment." },
        ],
      },
      {
        sectionName: "Network Penetration Testing",
        subsections: [
          { title: "Network Scanning with Nmap",           timeDuration: "1310", description: "Host discovery, port scanning, service and OS detection." },
          { title: "Exploitation with Metasploit",         timeDuration: "1570", description: "Use Metasploit to exploit known vulnerabilities in a lab." },
          { title: "Web App Security — SQLi & XSS",        timeDuration: "1420", description: "Demonstrate SQL Injection and XSS and how to defend against them." },
        ],
      },
    ],
  },
]

// ─── Main ────────────────────────────────────────────────────────────────────
async function seed() {
  await connectDB()
  console.log("\n🌱  Starting seed...\n")

  // 1. Wipe previous seeded data
  console.log("🗑️   Clearing old seed data...")
  await SubSection.deleteMany({})
  await Section.deleteMany({})
  await Course.deleteMany({})
  await Category.deleteMany({})
  await User.deleteMany({ email: "instructor@studynotion.com" })
  console.log("    Done.\n")

  // 2. Create Categories
  console.log("📂  Creating categories...")
  const categoryMap = {}
  for (const cat of CATEGORIES) {
    const doc = await Category.create(cat)
    categoryMap[cat.name] = doc._id
    console.log(`    ✅  ${cat.name}`)
  }

  // 3. Create Instructor
  console.log("\n👨‍🏫  Creating instructor account...")
  const hashed = await bcrypt.hash("Instructor@123", 10)
  const profile = await Profile.create({
    gender: "Male",
    dateOfBirth: "1990-05-15",
    about: "Senior software engineer with 10+ years of industry experience. Passionate about making complex tech accessible.",
    contactNumber: 9876543210,
  })
  const instructor = await User.create({
    firstName: "Rahul",
    lastName: "Dev",
    email: "instructor@studynotion.com",
    password: hashed,
    accountType: "Instructor",
    active: true,
    approved: true,
    additionalDetails: profile._id,
    image: "https://api.dicebear.com/5.x/initials/svg?seed=Rahul Dev",
  })
  console.log(`    ✅  instructor@studynotion.com  /  Instructor@123`)
  console.log(`    ID: ${instructor._id}\n`)

  // 4. Create Courses with Sections & Subsections
  console.log("📚  Creating courses...")
  for (const courseData of COURSES) {
    const { sections: sectionsData, categoryName, ...fields } = courseData

    // build sections → subsections
    const sectionIds = []
    for (const sec of sectionsData) {
      const subIds = []
      for (const sub of sec.subsections) {
        const s = await SubSection.create(sub)
        subIds.push(s._id)
      }
      const section = await Section.create({ sectionName: sec.sectionName, subSection: subIds })
      sectionIds.push(section._id)
    }

    // create course
    const course = await Course.create({
      ...fields,
      instructor: instructor._id,
      category: categoryMap[categoryName],
      courseContent: sectionIds,
      ratingAndReviews: [],
      studentsEnroled: [],
    })

    // link course → category and instructor
    await Category.findByIdAndUpdate(categoryMap[categoryName], { $push: { courses: course._id } })
    await User.findByIdAndUpdate(instructor._id,               { $push: { courses: course._id } })

    const totalSubs = sectionsData.reduce((n, s) => n + s.subsections.length, 0)
    console.log(`    ✅  ${course.courseName}  (${sectionsData.length} sections, ${totalSubs} lectures)`)
  }

  // 5. Summary
  console.log("\n🎉  Seed complete!\n")
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
  console.log(`  Categories : ${CATEGORIES.length}`)
  console.log(`  Courses    : ${COURSES.length}`)
  console.log(`  Instructor : instructor@studynotion.com`)
  console.log(`  Password   : Instructor@123`)
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n")

  await mongoose.disconnect()
  process.exit(0)
}

seed().catch((err) => {
  console.error("❌  Seed failed:", err.message)
  mongoose.disconnect()
  process.exit(1)
})