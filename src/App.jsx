import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div style={mainStyle}>

      {/* HEADER */}
      <div style={headerStyle}>
        <img 
          src="https://via.placeholder.com/120" 
          alt="profile" 
          style={imgStyle}
        />

        <motion.h1 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          style={nameStyle}
        >
          Kola Rasagna
        </motion.h1>

        <p>B.Tech CSE | Full Stack Developer | DSA | Python</p>

        <div>
          <a href="https://github.com/Rasagna2409" target="_blank">
            <button style={btnStyle}>GitHub</button>
          </a>

          <a href="https://www.linkedin.com/in/kola-rasagna-a576a6309" target="_blank">
            <button style={btnStyle}>LinkedIn</button>
          </a>

          <a href="/24895A0508_rasagna.pdf" target="_blank">
            <button style={btnStyle}>Resume</button>
          </a>
        </div>
      </div>

      {/* PROJECTS */}
      <section style={sectionStyle}>
        <h2>Projects</h2>

        <div style={gridStyle}>
          <Card title="Student Management System" link="https://github.com/Rasagna2409">
            Manages student data using DBMS.
          </Card>

          <Card title="Smart Irrigation System" link="https://github.com/Rasagna2409">
            Automates irrigation using sensors.
          </Card>

          <Card title="Algorithm Visualizer" link="https://github.com/Rasagna2409">
            Visualizes sorting algorithms.
          </Card>
        </div>
      </section>

      {/* SKILLS */}
      <section style={sectionStyle}>
        <h2>Skills</h2>
        <p>Python, Java, C | DSA, DBMS, OS | Git, GitHub</p>
      </section>

    </div>
  );
}

// 🔥 Card Component
function Card({ title, children, link }) {
  return (
    <div style={cardStyle}>
      <h3>{title}</h3>
      <p>{children}</p>
      <a href={link} target="_blank">
        <button style={smallBtn}>View</button>
      </a>
    </div>
  );
}

// 🔹 Styles
const mainStyle = {
  fontFamily: "Arial",
  background: "linear-gradient(to right, #dbeafe, #bfdbfe)",
  minHeight: "100vh"
};

const headerStyle = {
  textAlign: "center",
  padding: "40px",
  background: "rgba(255,255,255,0.2)",
  backdropFilter: "blur(10px)"
};

const nameStyle = {
  fontSize: "36px",
  background: "linear-gradient(to right, #3b82f6, #1d4ed8)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent"
};

const imgStyle = {
  borderRadius: "50%",
  marginBottom: "10px"
};

const sectionStyle = {
  padding: "30px"
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px"
};

const cardStyle = {
  padding: "20px",
  borderRadius: "12px",
  background: "white",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
};

const btnStyle = {
  margin: "5px",
  padding: "10px 15px",
  background: "#3b82f6",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const smallBtn = {
  marginTop: "10px",
  padding: "5px 10px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "5px"
};