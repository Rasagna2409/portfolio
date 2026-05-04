import { useState } from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
  const [dark, setDark] = useState(true);

  return (
    <div style={dark ? darkTheme : lightTheme}>

      {/* NAVBAR */}
      <nav style={navStyle}>
        <h3>Rasagna</h3>
        <button onClick={() => setDark(!dark)} style={btnStyle}>
          {dark ? "Light" : "Dark"}
        </button>
      </nav>

      {/* HEADER */}
      <div style={headerStyle}>
        <img src="/myphoto.jpg" style={imgStyle} alt="profile" />
        <h1 style={nameStyle}>Kola Rasagna</h1>
        <p>B.Tech CSE | Developer</p>
      </div>

      {/* PROJECTS */}
      <section style={sectionStyle}>
        <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>
          Projects
        </h2>

        <div style={gridStyle}>

          {/* 1. STUDENT MANAGEMENT */}
          <Card
            title="Student Management System"
            img="/student.png"
            desc="A database-driven system to manage student records, attendance, and results."
            features={[
              "Add, update, delete student records",
              "Manage attendance and results",
              "Structured database using SQL",
              "User-friendly interface for easy management"
            ]}
            tech="Python, MySQL"
            github="https://github.com/Rasagna2409/student-management-system"
            demo="https://student-mangement-system-l2gw.onrender.com"
          />

          {/* 2. SMART EXPENSES */}
          <Card
            title="Smart Expenses Tracker"
            img="/expenses.png"
            desc="A personal finance management system to track and analyze daily expenses."
            features={[
              "Add and categorize daily expenses",
              "Track monthly spending trends",
              "Visual charts (bar/pie)",
              "Budget planning and insights"
            ]}
            tech="React, JavaScript"
            github="https://github.com/Rasagna2409/smart-expenses-tracker"
            demo="https://smart-expense-tracker-rbknp4gghdoat9ljxdxtzp.streamlit.app"
          />

          {/* 3. COGNIFYZ */}
          <Card
            title="Cognifyz Internship Project"
            img="/cognifyz.png"
            desc="Worked on real-world tasks during Cognifyz internship."
            features={[
              "Solved practical problem statements",
              "Improved logical thinking",
              "Hands-on development experience",
              "Enhanced coding skills through real projects"
            ]}
            tech="Python / Web"
            github="https://github.com/Rasagna2409/cognifyz"
            demo="https://cognifyz-eta.vercel.app"
          />

          {/* 4. PYTHON PROJECTS */}
          <Card
            title="Python Mini Projects"
            img="/python.png"
            desc="Collection of Python programs showcasing core programming skills."
            features={[
              "File handling",
              "Automation scripts",
              "Problem-solving programs",
              "Projects demonstrating Python fundamentals"
            ]}
            tech="Python"
            github="https://github.com/Rasagna2409/Python_Internship_Project"
          />

          {/* 5. RESUME ANALYZER */}
          <Card
            title="Resume Analizer"
            img="/resume.png"
            desc="A tool to analyze and improve resumes."
            features={[
              "Resume parsing and analysis",
              "Improvement suggestions",
              "Automatic feedback for better job applications",
              "Helps job seekers optimize their resumes for ATS and recruiters"
            ]}
            tech="Python, NLP"
            github="https://github.com/Rasagna2409/resume_analyzer.git"
          />

          {/* 6. ALGORITHM VISUALIZER */}
          <Card
            title="Algorithm Visualizer"
            img="/algo.png"
            desc="An interactive web application to visualize sorting algorithms and understand their working step-by-step."
            features={[
            "Real-time visualization of sorting algorithms",
            "Supports Bubble Sort, Selection Sort, etc.",
            "Helps in understanding time complexity",
            "Interactive and user-friendly UI"
            ]}
            tech="React, JavaScript"
            github="https://github.com/Rasagna2409/Algorithm-Visualizer"
            demo="https://algorithm-visualizer-silk-five.vercel.app"
          />

        </div>
      </section>

    </div>
  );
}

// 🔹 Card Component
function Card({ title, desc, github, demo, img, features, tech }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, boxShadow: "0 0 20px #60a5fa" }}
      transition={{ duration: 0.5 }}
      style={cardStyle}
    >
      <img src={img} style={cardImg} alt={title} />
      <h3 style={titleStyle}>{title}</h3>
      <p>{desc}</p>

      {features && (
        <>
          <h4>Features:</h4>
          <ul style={listStyle}>
            {features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </>
      )}

      {tech && (
        <>
          <h4>Tech Stack:</h4>
          <p>{tech}</p>
        </>
      )}

      {/* 🔥 BUTTONS */}
      <div style={btnGroup}>
        <a href={github} target="_blank" rel="noreferrer">
          <button style={smallBtn}>GitHub</button>
        </a>

        {demo && (
          <a href={demo} target="_blank" rel="noreferrer">
            <button style={demoBtn}>Live Demo</button>
          </a>
        )}
      </div>
    </motion.div>
  );
}


const btnGroup = {
  display: "flex",
  gap: "10px",
  justifyContent: "center",
  marginTop: "10px"
};

const demoBtn = {
  padding: "6px 12px",
  background: "linear-gradient(to right, #10b981, #34d399)", // green
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const titleStyle = {
  fontSize: "20px",   // increase from default
  fontWeight: "bold",
  marginTop: "10px"
};

// 🔹 THEMES
const darkTheme = {
  background: "linear-gradient(to right, #0f172a, #1e3a8a, #60a5fa)",
  color: "white",
  minHeight: "100vh"
};

const lightTheme = {
  background: "#f8fafc",
  color: "#000",
  minHeight: "100vh"
};

// 🔹 STYLES
const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px",
  background: "#0f172a",
  color: "white"
};

const headerStyle = {
  textAlign: "center",
  padding: "30px"
};

const nameStyle = {
  fontSize: "48px",   // 🔥 bigger
  fontWeight: "bold",
  color: "#60a5fa",
  letterSpacing: "1px"
};

const imgStyle = {
  width: "100px",
  borderRadius: "50%"
};

const sectionStyle = {
  padding: "30px"
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px"
};

const cardStyle = {
  background: "#1e293b",
  padding: "15px",
  borderRadius: "12px",
  color: "white",
  boxShadow: "0 5px 20px rgba(0,0,0,0.3)"
};

const cardImg = {
  width: "100%",
  height: "150px",
  objectFit: "cover",
  borderRadius: "10px"
};

const btnStyle = {
  padding: "5px 10px",
  background: "#1d4ed8",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
};

const smallBtn = {
  marginTop: "10px",
  padding: "6px 12px",
  background: "linear-gradient(to right, #3b82f6, #60a5fa)",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const listStyle = {
  textAlign: "left",
  paddingLeft: "18px",
  fontSize: "14px"
};