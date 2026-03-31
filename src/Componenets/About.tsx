import Sales from "../assets/Sales.png"
const paragraphs = [
  "I am a motivated and adaptable professional with a Bachelor's degree in Foreign Trade Economics from Helwan University. I have a strong foundation in economic principles and an understanding of international trade dynamics, equipped with analytical and problem-solving skills.",
  "I have hands-on experience in sales and management. As a Sales Representative at Telecom Egypt, I developed strong customer psychology and communication skills, mastered lead generation, client retention, and closing deals with high success rates.",
  "Previously, as Branch Manager at El-Habashy Abdel Maaboud Coffee, I oversaw all daily operations including customer service, staff management, and inventory control, while developing strategies to achieve sales targets and increase profitability.",
];

export default function About() {
  return (
    <section id="about" style={{ padding: "5rem 1.5rem", background: "var(--bg2)", color: "var(--ink)" }}>
      <div className="about-inner" style={{
        maxWidth: 1280, margin: "0 auto",
        display: "flex", flexWrap: "wrap", gap: "3.5rem", alignItems: "center",
      }}>

        {/* Image */}
        <div style={{ flex: "1 1 280px", minWidth: 0 }}>
          <img
            src={Sales}
            alt="Sales"
            style={{ borderRadius: 16, boxShadow: "0 20px 60px rgba(0,0,0,.12)", width: "100%" }}
          />
        </div>

        {/* Text */}
        <div style={{ flex: "1 1 280px", minWidth: 0 }}>
          <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2rem)", fontWeight: 700, marginBottom: "1.5rem" }}>
            About Me
          </h2>
          {paragraphs.map((p, i) => (
            <p key={i} style={{ color: "var(--ink2)", lineHeight: 1.8, fontSize: "1rem", marginBottom: "1rem" }}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
