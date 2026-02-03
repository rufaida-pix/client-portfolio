import React from "react";
// import {  FaReact,  FaNodeJs,  FaGitAlt,  FaServer,} from "react-icons/fa";
// import { SiMongodb, SiExpress, SiJavascript } from "react-icons/si";
import {FaSearch,FaChartLine,FaTools,FaLink,FaMapMarkerAlt,FaTachometerAlt,FaFileAlt,FaMobileAlt,FaShieldAlt,FaBug,FaGlobe,
  FaUserCheck,} from "react-icons/fa";
import './portfolio.css'
const skillsData = [
  {
    icon: <FaSearch />,
    title: "On-Page SEO",
    desc: "Optimizing meta tags, headings, content structure, internal linking, and keyword placement for higher rankings.",
  },
  {
    icon: <FaLink />,
    title: "Off-Page SEO",
    desc: "High-quality backlink building, guest posting, citations, and authority development strategies.",
  },
  {
    icon: <FaTools />,
    title: "Technical SEO",
    desc: "Website audits, crawlability fixes, indexing, sitemaps, robots.txt, and schema implementation.",
  },
  {
    icon: <FaTachometerAlt />,
    title: "Core Web Vitals",
    desc: "Optimizing LCP, CLS, and INP to improve user experience and Google ranking signals.",
  },
  {
    icon: <FaChartLine />,
    title: "Website Speed Optimization",
    desc: "Improving load speed using caching, image optimization, minification, and performance audits.",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Local SEO & GMB Optimization",
    desc: "Ranking Google My Business profiles with local keywords, reviews, citations, and map SEO.",
  },
  {
    icon: <FaFileAlt />,
    title: "SEO Content Optimization",
    desc: "Optimizing blog posts, landing pages, and service pages for search intent and conversions.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile SEO",
    desc: "Ensuring mobile-first indexing, responsive design, and mobile usability improvements.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Website Security SEO",
    desc: "Implementing HTTPS, fixing security warnings, and protecting sites from SEO spam issues.",
  },
  {
    icon: <FaBug />,
    title: "SEO Error Fixing",
    desc: "Fixing 404 errors, redirects, canonical issues, duplicate content, and broken links.",
  },
  {
    icon: <FaGlobe />,
    title: "International SEO",
    desc: "Optimizing multilingual and multi-region websites using hreflang and geo-targeting.",
  },
  {
    icon: <FaUserCheck />,
    title: "SEO Analytics & Reporting",
    desc: "Tracking performance using Google Analytics, Search Console, and data-driven SEO reports.",
  },
];

const Skills = () => {
  return (
    <section  className="skills-section">
      <h2 className="skills-title">MY SKILLS</h2>
<hr className="hrr"/>
    <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.title}</h3>
            <p>{skill.desc}</p>
          </div>
        ))}
      </div>
      
    </section>
  );
};
export default Skills;


