const skills = [
  "Product Design Leadership",
  "Design Systems",
  "UX Strategy",
  "Team Building & Mentorship",
  "Figma & Prototyping",
  "User Research",
  "DesignOps",
  "Cross-functional Delivery",
];

const process = [
  {
    num: "01",
    title: "Discovery & Stakeholder Alignment",
    desc: "I begin every project by aligning on business goals, user pain points, and technical constraints — before any design work begins.",
  },
  {
    num: "02",
    title: "Creative Direction",
    desc: "I define the design north star and set clear guardrails so the team can move fast without losing coherence or quality.",
  },
  {
    num: "03",
    title: "Iterative Delivery",
    desc: "Structured sprint cycles with continuous feedback loops. I review every major deliverable and actively unblock designers.",
  },
  {
    num: "04",
    title: "Ship, Measure & Learn",
    desc: "Delivery doesn't end at handoff. I track design impact through product metrics and feed learnings back into the next cycle.",
  },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-header">
        <div>
          <p className="section-label">Background</p>
          <h2 className="section-title">How I Work</h2>
        </div>
      </div>

      <div className="about-grid">
        <div className="about-left">
          <p className="about-bio">
            I&apos;m the <strong>Head of Creative</strong> at a SaaS cybersecurity
            company, where I lead a team of product designers to deliver
            experiences that make complex security workflows feel intuitive and
            trustworthy.
            <br /><br />
            I sit at the intersection of strategic direction and hands-on
            craft — setting the creative vision, ensuring delivery quality, and
            removing obstacles so designers can do their best work.
            <br /><br />
            My background spans product design, design systems, and UX research
            across B2B SaaS environments. I&apos;ve shipped products used by
            enterprise security teams globally and scaled design teams from the
            ground up.
          </p>

          <div className="skills-list">
            {skills.map((skill) => (
              <div className="skill-item" key={skill}>
                <span className="skill-check">✓</span>
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-right">
          <p className="section-label" style={{ marginBottom: "1.5rem" }}>My Process</p>
          <div className="process-list">
            {process.map((step) => (
              <div className="process-item" key={step.num}>
                <span className="process-num">{step.num}</span>
                <div className="process-body">
                  <p className="process-title">{step.title}</p>
                  <p className="process-desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
