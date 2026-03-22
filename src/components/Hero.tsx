export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-eyebrow animate-in">
          <span className="hero-eyebrow-dot" />
          Available for select collaborations
        </div>
        <h1 className="hero-headline animate-in delay-1">
          Design that makes<br />
          complex <em>feel simple.</em>
        </h1>
        <p className="hero-sub animate-in delay-2">
          I lead product design teams at a SaaS cybersecurity company — turning
          dense security workflows into experiences that are fast, clear, and
          trusted by enterprise teams globally.
        </p>
        <div className="hero-actions animate-in delay-3">
          <a href="#projects" className="btn-primary">
            View case studies →
          </a>
          <a href="#contact" className="btn-ghost">
            Get in touch
          </a>
        </div>
      </div>

      <div className="hero-right animate-in delay-2">
        <div className="hero-stats-grid">
          <div className="hero-stat">
            <span className="hero-stat-num hero-stat-accent">5+</span>
            <span className="hero-stat-label">Years leading design in SaaS</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">12</span>
            <span className="hero-stat-label">Designers mentored & hired</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">3</span>
            <span className="hero-stat-label">Major product launches</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num hero-stat-accent">∞</span>
            <span className="hero-stat-label">Iterations before it's right</span>
          </div>
        </div>
      </div>
    </section>
  );
}
