import React from "react";
import { resume } from "@/data/resume";

/**
 * Hidden CV view that becomes visible only when the user triggers `window.print()`.
 * Layout is light, recruiter-friendly, single-page where possible.
 */
export default function PrintCV() {
  return (
    <div
      className="print-only"
      data-testid="print-cv"
      style={{
        padding: "32px 40px",
        color: "#111",
        background: "#fff",
        fontFamily: "'Familjen Grotesk', Helvetica, Arial, sans-serif",
        fontSize: "11pt",
        lineHeight: 1.45,
      }}
    >
      <header
        style={{
          borderBottom: "2px solid #111",
          paddingBottom: "12px",
          marginBottom: "18px",
        }}
      >
        <h1
          style={{
            fontFamily: "'Fraunces', Georgia, serif",
            fontSize: "30pt",
            margin: 0,
            letterSpacing: "-0.02em",
          }}
        >
          {resume.name}
        </h1>
        <div style={{ marginTop: 6, fontSize: "10pt", color: "#444" }}>
          {resume.location} · {resume.phone} · {resume.email}
        </div>
      </header>

      <Section title="Summary">
        <p style={{ margin: 0 }}>{resume.summary}</p>
      </Section>

      <Section title="Key Skills">
        <p style={{ margin: 0 }}>
          {resume.skillGroups
            .flatMap((g) => g.items)
            .join(" · ")}
          {" · "}Full UK Driving Licence
        </p>
      </Section>

      <Section title="Professional Experience">
        {resume.experience.map((j) => (
          <div key={j.company} style={{ marginBottom: 14 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
              }}
            >
              <strong style={{ fontSize: "12pt" }}>
                {j.role} — {j.company}
              </strong>
              <span style={{ fontSize: "10pt", color: "#444" }}>{j.period}</span>
            </div>
            <ul style={{ margin: "6px 0 0 18px", padding: 0 }}>
              {j.bullets.map((b, i) => (
                <li key={i} style={{ marginBottom: 3 }}>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Education">
        {resume.education.map((e) => (
          <div key={e.degree} style={{ marginBottom: 6 }}>
            <strong>{e.degree}</strong>
            {e.grade ? `, ${e.grade}` : ""} — {e.school}
            {e.period ? ` (${e.period})` : ""}
          </div>
        ))}
      </Section>

      <Section title="Certifications">
        <p style={{ margin: 0 }}>{resume.certifications.join(" · ")}</p>
      </Section>

      <Section title="Languages">
        <p style={{ margin: 0 }}>
          {resume.languages
            .map((l) => `${l.name} (${l.label})`)
            .join(" · ")}
        </p>
      </Section>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section style={{ marginBottom: 16 }}>
      <h2
        style={{
          fontFamily: "'Fraunces', Georgia, serif",
          fontSize: "12pt",
          textTransform: "uppercase",
          letterSpacing: "0.18em",
          color: "#FF5A36",
          margin: "0 0 8px",
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
