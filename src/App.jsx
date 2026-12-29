import React, { useEffect, useState } from "react";

const projects = [
  {
    number: "01",
    category: "PAYMENTS · AWS",
    title: "Authorization at the speed of now.",
    description:
      "A resilient gateway routing partner transactions across card, commercial, virtual, and digital wallet flows—with smart PAN lookups and dependable fallbacks.",
    stack: ["Java 17", "Spring Boot", "AWS", "DynamoDB"],
    visual: "gateway",
    visualLabel: "REAL-TIME AUTHORIZATION",
    metric: "LOW LATENCY",
    metricNote: "Routing, refined",
  },
  {
    number: "02",
    category: "RETAIL · EVENT-DRIVEN",
    title: "Keeping every repair in motion.",
    description:
      "A connected retail service ecosystem for repairs, shipping, orders, and store operations—built to move work reliably from intake to customer update.",
    stack: ["Spring Boot", "SQS / SNS", "DynamoDB", "Fargate"],
    visual: "retail",
    visualLabel: "REPAIR SERVICE",
    metric: "EVENT-DRIVEN",
    metricNote: "From intake to done",
  },
  {
    number: "03",
    category: "HEALTHCARE · MICROSERVICES",
    title: "Making complex benefits feel simple.",
    description:
      "Modernized service workflows that help health plans and benefits teams process enrollment changes, secure data, and keep essential records moving.",
    stack: ["Java", "Spring", "ActiveMQ", "PostgreSQL"],
    visual: "health",
    visualLabel: "BENEFITS PLATFORM",
    metric: "BUILT FOR CARE",
    metricNote: "Reliable by design",
  },
  {
    number: "04",
    category: "FINTECH · GLOBAL PAYMENTS",
    title: "One seamless checkout. Many ways to pay.",
    description:
      "Integrated global payment partners into high-volume digital commerce, with a focus on secure, efficient, and dependable transaction processing.",
    stack: ["Java", "REST APIs", "Jersey", "Oracle"],
    visual: "payments",
    visualLabel: "PAYMENT NETWORK",
    metric: "GLOBAL REACH",
    metricNote: "Connected checkout",
  },
];

const experience = [
  {
    dates: "AUG 2025 — PRESENT",
    company: "Capital One",
    role: "Backend Java Developer",
    detail:
      "Building an AWS-powered authorization gateway and real-time routing services for retail and digital wallet payments.",
    tags: ["Java 17", "Spring Boot", "AWS", "DynamoDB"],
  },
  {
    dates: "APR 2022 — JUL 2025",
    company: "Signet Jewelers",
    role: "Full Stack Java Developer",
    detail:
      "Modernized repair, shipment, and order services into an event-driven AWS ecosystem serving a large retail operation.",
    tags: ["Microservices", "SQS / SNS", "Angular", "Fargate"],
  },
  {
    dates: "MAY 2020 — MAR 2022",
    company: "Fidelity Investments",
    role: "Full Stack Java Developer",
    detail:
      "Developed healthcare plan and benefits-processing applications, file workflows, and service integrations.",
    tags: ["Java", "Spring", "ActiveMQ", "Azure"],
  },
  {
    dates: "OCT 2019 — APR 2020",
    company: "eGate Solutions",
    role: "Backend Java Developer",
    detail:
      "Built back-office features for airline retail operations and imported ISOS/IBOS data into the TS5 system. Helped migrate the application to AWS EC2 and developed Spring MVC/REST services secured with Spring Security and backed by PostgreSQL and Hibernate.",
    tags: ["Java 8", "Spring MVC", "AWS EC2", "PostgreSQL", "Hibernate"],
  },
  {
    dates: "NOV 2017 — SEP 2019",
    company: "Apple",
    role: "Full Stack Java Developer",
    detail:
      "Integrated WeChat Pay, Alipay, and Adyen into iTunes Payments for international checkout. Also built a scheduled reporting app that fetched API data, calculated statistics, generated CSVs, and emailed reports.",
    tags: ["Java 8", "JAX-RS / Jersey", "REST APIs", "Oracle", "JUnit"],
  },
  {
    dates: "SEP 2016 — OCT 2017",
    company: "Salt River Pima-Maricopa Indian Community (SRPMIC)",
    role: "Full Stack Java Developer",
    detail:
      "Developed business-license and case-management applications for community businesses and legal teams, including Spring Boot MVC/REST features, Thymeleaf pages, and MongoDB persistence. Worked across TDD, CI, and production delivery.",
    tags: ["Java 7", "Spring Boot", "Thymeleaf", "MongoDB", "Maven / Jenkins"],
  },
  {
    dates: "JUN 2011 — NOV 2014",
    company: "CarTrade",
    role: "J2EE / Java Developer",
    detail:
      "Built and supported web applications, database integrations, and core business features through the full SDLC.",
    tags: ["Java", "J2EE", "Spring", "Hibernate"],
  },
];

const capabilities = [
  { title: "Backend & APIs", detail: "Java · Spring Boot · REST · Microservices" },
  { title: "Cloud & delivery", detail: "AWS · Docker · CI/CD · Production support" },
  { title: "Data & messaging", detail: "DynamoDB · PostgreSQL · SQS · SNS · ActiveMQ" },
  { title: "Team & craft", detail: "Agile · TDD · Mentoring · Performance tuning" },
];

function ArrowIcon({ direction = "right" }) {
  return (
    <svg
      aria-hidden="true"
      className={direction === "left" ? "arrow-icon arrow-icon--left" : "arrow-icon"}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path d="M4.5 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ProjectArtwork({ project, index }) {
  return (
    <div className={`project-art project-art--${project.visual}`} aria-hidden="true">
      <div className="art-topline">
        <span className="art-dot" />
        <span>{project.visualLabel}</span>
        <span className="art-live">LIVE SYSTEM</span>
      </div>
      <div className="art-grid">
        <div className="art-node art-node--source">
          <span className="node-symbol">{index === 3 ? "↗" : index === 2 ? "+" : "↔"}</span>
          <span>{index === 0 ? "PARTNER" : index === 1 ? "ORDER IN" : index === 2 ? "MEMBER" : "CUSTOMER"}</span>
        </div>
        <div className="art-connector art-connector--one"><i /></div>
        <div className="art-node art-node--core">
          <span className="core-orbit"><i /><i /><i /></span>
          <span>{index === 0 ? "GATEWAY" : index === 1 ? "ORCHESTRATE" : index === 2 ? "PROCESS" : "CHECKOUT"}</span>
        </div>
        <div className="art-connector art-connector--two"><i /></div>
        <div className="art-node art-node--target">
          <span className="node-symbol">{index === 0 ? "✓" : index === 1 ? "↻" : index === 2 ? "◈" : "✓"}</span>
          <span>{index === 0 ? "APPROVED" : index === 1 ? "FULFILLED" : index === 2 ? "ENROLLED" : "CONFIRMED"}</span>
        </div>
      </div>
      <div className="art-bottomline">
        <div className="art-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        <div className="art-caption">
          <strong>{project.metric}</strong>
          <span>{project.metricNote}</span>
        </div>
      </div>
      <span className="art-index">0{index + 1} / 04</span>
    </div>
  );
}

function App() {
  const [activeProject, setActiveProject] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveProject((current) => (current + 1) % projects.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const moveProject = (direction) => {
    setActiveProject((current) => (current + direction + projects.length) % projects.length);
  };

  const project = projects[activeProject];

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Jay Dalayi home">
          JD<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span />
        </button>
        <nav className={menuOpen ? "nav nav--open" : "nav"} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a className="nav-contact" href="mailto:dvjkr07@gmail.com" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <ArrowIcon />
          </a>
        </nav>
      </header>

      <main id="home">
        <section className="hero section-shell">
          <div className="hero-copy">
            <div className="eyebrow"><span className="availability-dot" /> SENIOR JAVA DEVELOPER <span className="eyebrow-separator">·</span> CHICAGO, IL</div>
            <h1>Building the<br />systems behind<br /><span>what&apos;s next.</span></h1>
            <p className="hero-intro">
              I&apos;m Jay — a software engineer who turns complex challenges into dependable, cloud-native products people can count on.
            </p>
            <div className="hero-actions">
              <a className="button button--primary" href="#work">View projects <ArrowIcon /></a>
              <a className="text-link" href="/Jay-Dalayi-Resume.docx" download>
                Download resume <span className="download-mark">↓</span>
              </a>
            </div>
            <div className="hero-meta">
              <span><strong>12+</strong> years building</span>
              <span className="meta-divider" />
              <span><strong>3</strong> professional certifications</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-orbit hero-orbit--outer" aria-hidden="true" />
            <div className="hero-orbit hero-orbit--inner" aria-hidden="true" />
            <div className="hero-spark hero-spark--one" aria-hidden="true" />
            <div className="hero-spark hero-spark--two" aria-hidden="true" />
            <div className="hero-spark hero-spark--three" aria-hidden="true" />
            <figure className="hero-portrait">
              <img src="/Jay-Dalayi-Portrait.jpeg" alt="Jay Dalayi wearing a blue suit" />
              <figcaption className="portrait-caption">
                <span className="portrait-location">CHICAGO, IL</span>
                <strong>Jay Dalayi</strong>
                <span className="portrait-specialty">JAVA · AWS · CLOUD</span>
              </figcaption>
            </figure>
            <div className="floating-chip floating-chip--aws"><span className="chip-icon">⌘</span> AWS CLOUD</div>
            <div className="floating-chip floating-chip--java"><span className="chip-icon chip-icon--java">J</span> JAVA 17</div>
            <div className="hero-coordinate">41°52&apos;N&nbsp; / &nbsp;87°38&apos;W</div>
          </div>
          <a href="#work" className="scroll-cue"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="work-section section-shell" id="work">
          <div className="section-heading">
            <div>
              <span className="section-kicker">A FEW THINGS I&apos;VE HELPED BUILD</span>
              <h2>Project <span>highlights.</span></h2>
            </div>
            <div className="slider-controls">
              <span className="slide-count"><b>0{activeProject + 1}</b> / 0{projects.length}</span>
              <button type="button" className="round-button" onClick={() => moveProject(-1)} aria-label="Previous project"><ArrowIcon direction="left" /></button>
              <button type="button" className="round-button" onClick={() => moveProject(1)} aria-label="Next project"><ArrowIcon /></button>
            </div>
          </div>
          <article className="project-card" key={project.number}>
            <ProjectArtwork project={project} index={activeProject} />
            <div className="project-info">
              <div className="project-number">{project.number}<span> / 04</span></div>
              <div className="project-copy">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
              </div>
              <div className="project-pagination" role="group" aria-label="Choose a featured project">
                {projects.map((item, index) => (
                  <button
                    key={item.number}
                    className={index === activeProject ? "pagination-dot pagination-dot--active" : "pagination-dot"}
                    type="button"
                    aria-label={`Show project ${index + 1}: ${item.title}`}
                    aria-current={index === activeProject ? "true" : undefined}
                    onClick={() => setActiveProject(index)}
                  />
                ))}
              </div>
            </div>
          </article>
          <p className="work-note"><span>↳</span> Representative projects based on professional experience. Details are kept high-level.</p>
        </section>

        <section className="about-section" id="about">
          <div className="section-shell about-inner">
            <div className="about-lead">
              <span className="section-kicker">A LITTLE ABOUT ME</span>
              <h2>Good software<br />is a <span>team sport.</span></h2>
            </div>
            <div className="about-copy">
              <p className="about-statement">I like making complicated things feel clear — in the architecture, in the code, and in the way a team works together.</p>
              <p>Over 12+ years, I&apos;ve helped teams ship enterprise applications across financial services, retail, healthcare, and more. I care about dependable systems, thoughtful engineering, and the small details that make a product feel right.</p>
              <div className="education-card">
                <span className="education-icon">↗</span>
                <div><span className="education-label">EDUCATION</span><strong>MS, Applied Computer Science</strong><small>Northwest Missouri State University · 2016</small></div>
              </div>
            </div>
            <div className="capability-grid">
              {capabilities.map((item, index) => (
                <div className="capability" key={item.title}>
                  <span className="capability-index">0{index + 1}</span>
                  <div><h3>{item.title}</h3><p>{item.detail}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="experience-section section-shell" id="experience">
          <div className="section-heading experience-heading">
            <div><span className="section-kicker">WHERE I&apos;VE MADE AN IMPACT</span><h2>The <span>journey.</span></h2></div>
            <p>A few chapters from a career spent solving meaningful problems with good people.</p>
          </div>
          <div className="timeline">
            {experience.map((job, index) => (
              <article className="timeline-item" key={job.company}>
                <span className="timeline-date">{job.dates}</span>
                <span className={index === 0 ? "timeline-marker timeline-marker--current" : "timeline-marker"} />
                <div className="timeline-main">
                  <div className="timeline-title-row"><h3>{job.company}</h3><span>{job.role}</span></div>
                  <p>{job.detail}</p>
                  <div className="tag-list">{job.tags.map((tag) => <span className="tag tag--subtle" key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
          <div className="certification-strip">
            <span className="section-kicker">CERTIFIED IN</span>
            <div><span>AWS Certified Cloud Practitioner</span><i /> <span>AWS Certified Developer — Associate</span><i /> <span>Professional Scrum Developer</span></div>
          </div>
        </section>

        <footer className="footer section-shell" id="contact">
          <div className="footer-main">
            <span className="section-kicker">HAVE A GOOD CHALLENGE?</span>
            <h2>Let&apos;s make<br /><span>it happen.</span></h2>
            <a className="button button--primary" href="mailto:dvjkr07@gmail.com">Get in touch <ArrowIcon /></a>
          </div>
          <div className="footer-bottom">
            <a className="wordmark" href="#home">JD<span>.</span></a>
            <div className="footer-links">
              <a href="mailto:dvjkr07@gmail.com">Email</a>
              <a href="https://www.linkedin.com/in/jayd0807/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
              <a href="/Jay-Dalayi-Resume.docx" download>Resume <span>↓</span></a>
            </div>
            <span className="copyright">© {new Date().getFullYear()} Jay Dalayi · Made with care in Chicago</span>
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;
