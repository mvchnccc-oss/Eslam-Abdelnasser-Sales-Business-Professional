import { useState } from "react";
import Telecom from "../assets/Telecom.jpg";
import Alhabashy from "../assets/Alhaashy.png";

interface Project {
  title: string;
  desc: string;
  period: string;
  tags: string[];
  img: string;
}

const PROJECTS: Project[] = [
  {
    title: "Sales Representative – Telecom Egypt",
    desc: "Committed to 3 weeks of 'Super Sales' training. Developed a strong understanding of customer psychology and effective communication strategies. Honed skills in lead generation, client retention, and closing deals with a high success rate.",
    period: "January 2024 – Present",
    tags: ["Sales", "Customer Psychology", "Lead Generation", "Client Retention"],
    img: Telecom,
  },
  {
    title: "Branch Manager – El-Habashy Coffee",
    desc: "Oversaw all daily branch operations including customer service, staff management, and inventory control. Managed and mentored a team of employees to enhance performance. Developed and implemented strategies to achieve sales targets and increase profitability.",
    period: "January 2018 – December 2020",
    tags: ["Management", "Operations", "Team Leadership", "Sales Strategy"],
    img: Alhabashy,
  },
];

function ProjectCard({ project }: { project: Project }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "var(--card)", border: "1px solid var(--border)",
        borderRadius: 16, overflow: "hidden",
        transition: "transform .3s, box-shadow .3s",
        transform: hov ? "translateY(-8px)" : "translateY(0)",
        boxShadow: hov ? "0 20px 60px rgba(0,0,0,.15)" : "none",
      }}
    >
      {/* Image Banner */}
      <div style={{ overflow: "hidden", aspectRatio: "16/9", position: "relative", borderBottom: "1px solid var(--border)" }}>
        <img
          src={project.img}
          alt={project.title}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transition: "transform .5s",
            transform: hov ? "scale(1.05)" : "scale(1)",
          }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(37,99,235,.15)",
          opacity: hov ? 1 : 0, transition: "opacity .3s",
        }} />
      </div>

      {/* Body */}
      <div style={{ padding: "1.5rem" }}>
        <div style={{ fontSize: "0.78rem", color: "#2563eb", fontWeight: 600, marginBottom: "0.4rem" }}>
          {project.period}
        </div>
        <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--ink)" }}>
          {project.title}
        </h3>
        <p style={{ color: "var(--ink2)", fontSize: "0.875rem", marginBottom: "1rem", lineHeight: 1.6 }}>
          {project.desc}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {project.tags.map(t => (
            <span key={t} style={{
              padding: "0.2rem 0.75rem", borderRadius: 99,
              background: "rgba(59,130,246,.1)", color: "#2563eb",
              fontSize: "0.75rem", fontWeight: 600,
            }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "5rem 1.5rem", background: "var(--bg2)", color: "var(--ink)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        <div style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "3rem",
        }}>
          <div>
            <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2rem)", fontWeight: 700, marginBottom: "0.75rem" }}>
              Work Experience
            </h2>
            <p style={{ color: "var(--ink2)", maxWidth: 480 }}>
              A track record of leadership, sales excellence, and operational management.
            </p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
          {PROJECTS.map(p => <ProjectCard key={p.title} project={p} />)}
        </div>
      </div>
    </section>
  );
}
