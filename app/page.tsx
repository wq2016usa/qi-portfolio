import Image from "next/image";

// app/page.tsx
export default function Home() {
  const profile = {
    name: "Qi Wang",
    title: "Full-Stack / Frontend Engineer",
    location: "Austin, TX (Remote OK)",
    email: "qiwang679@gmail.com",
    phone: "(312) 468-7157",
    linkedinText: "LinkedIn",
    linkedinUrl: "https://www.linkedin.com/in/wilsonwang236/", // TODO: 填你的 LinkedIn
    githubText: "GitHub",
    githubUrl: "https://github.com/wq2016usa", // TODO: 填你的 GitHub
    summary:
      "Software engineer with 5+ years of experience across frontend and backend systems. Specialized in React, JavaScript, TypeScript, and Node.js. Delivered enterprise web platforms, optimized performance, improved developer efficiency, and collaborated closely with product/design teams to ship high-quality features.",
  };

  const experience = [
    {
      role: "Full-Stack Developer",
      company: "Walmart",
      meta: "San Jose, CA · May 2025 – Jan 2026",
      bullets: [
        "Built modular, reusable React components to improve maintainability and front-end flexibility.",
        "Optimized Node.js/TypeScript microservices; deployed with Docker & Kubernetes for reliable releases.",
        "Implemented unit tests with Jest + React Testing Library to reduce regressions in fast iterations.",
        "Created OpenObserve dashboards to enhance observability and operational insights.",
        "Developed social eCommerce features leveraging Python/Scala/Spark/Airflow for data-driven personalization.",
      ],
      tags: ["React", "Node.js", "TypeScript", "Kubernetes", "Docker", "Testing", "Observability"],
    },
    {
      role: "Frontend Engineer",
      company: "Walksonwood",
      meta: "Austin, TX · Jan 2025 – Apr 2025",
      bullets: [
        "Developed web apps with React and Node.js; delivered features end-to-end from requirements to deployment.",
        "Worked in Agile teams with product/business/automation to ship iteratively and reliably.",
      ],
      tags: ["React", "Node.js", "Agile"],
    },
    {
      role: "Frontend Engineer",
      company: "Avary.ai",
      meta: "Remote · Jan 2024 – Dec 2024",
      bullets: [
        "Maintained company website (WordPress) and improved SEO and web presence.",
        "Revamped UI and refactored code to improve usability and performance.",
        "Built interactive landing experiences using React, JavaScript, and CSS.",
      ],
      tags: ["React", "WordPress", "SEO", "Refactor"],
    },
    {
      role: "Frontend Engineer",
      company: "Verizon",
      meta: "Austin, TX · Aug 2021 – Dec 2023",
      bullets: [
        "Developed internal CMS with React/Redux/SCSS to replace a legacy Adobe solution.",
        "Implemented secure workflows: tagging, uploads, publishing, declassification.",
        "Reduced build size ~30% by replacing inefficient deps and optimizing build config.",
        "Improved team collaboration by enabling interactive testing via Swagger (OpenAPI).",
        "Upgraded to React 18 and reduced re-render time up to 60% by cutting unnecessary calls.",
      ],
      tags: ["React", "Redux", "SCSS", "React 18", "Performance", "OpenAPI"],
    },
  ];

  const projects = [
    {
      name: "Social Carousel (Walmart)",
      meta: "May 2025 – Jan 2026",
      bullets: [
        "Built user-facing social eCommerce components and integrated services.",
        "Connected frontend features with backend services & pipelines for personalization and analytics-driven behavior.",
      ],
      links: [{ text: "Case Study", url: "#" }],
    },
    {
      name: "Avary.ai Website",
      meta: "Jun 2024 – Dec 2024",
      bullets: [
        "Optimized legacy UI modules and improved usability through refactoring and UI revamp.",
        "Integrated reusable components with TypeScript and Angular to modernize modules.",
      ],
      links: [{ text: "avary.ai", url: "https://www.avary.ai/" }],
    },
    {
      name: "SPM (Site Project Management) Web App",
      meta: "Aug 2021 – Dec 2023",
      bullets: [
        "Built unified views/detail pages and modal flows to improve UX.",
        "Implemented reusable components and ESLint configuration to improve code quality.",
      ],
      links: [{ text: "Demo", url: "#" }],
    },
  ];

  const skills = {
    Languages: ["JavaScript", "TypeScript", "HTML5", "CSS", "SQL", "Java", "Python", "C++"],
    Frontend: ["React", "Redux", "Webpack", "NPM", "Responsive UI"],
    Backend: ["Node.js", "REST APIs", "GraphQL", "Spring Boot (basic)", "MySQL", "MongoDB"],
    DevOps_Cloud: ["AWS (EC2, S3, VPC, Route53, CloudWatch, CloudFormation)", "Docker", "Kubernetes", "Jenkins"],
    Data: ["Spark", "Airflow", "Hive"],
    Observability: ["OpenObserve", "Splunk"],
  };

  const education = [
    { school: "Concordia University Chicago", degree: "M.S. Computer Science", meta: "Chicago, IL · 08/2018 – 05/2021" },
    { school: "Concordia University Chicago", degree: "MBA", meta: "Chicago, IL · 08/2016 – 08/2018" },
  ];

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Top nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <a href="#top" className="font-semibold tracking-tight">
            {profile.name}
          </a>
          <nav className="hidden gap-5 text-sm text-neutral-300 md:flex">
            <a className="hover:text-white" href="#experience">Experience</a>
            <a className="hover:text-white" href="#projects">Projects</a>
            <a className="hover:text-white" href="#skills">Skills</a>
            <a className="hover:text-white" href="#education">Education</a>
            <a className="hover:text-white" href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#"
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
              title="TODO: 替换为你的简历 PDF 链接"
            >
              Download Resume
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="mx-auto max-w-5xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-start">
          <div>
            <p className="text-sm text-neutral-400">{profile.location}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">
              {profile.title}
            </h1>
            <p className="mt-4 max-w-2xl text-neutral-300 leading-relaxed">
              {profile.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-xl bg-white text-neutral-950 px-4 py-2 text-sm font-medium hover:opacity-90"
              >
                Email Me
              </a>
              <a
                href={profile.linkedinUrl}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
              >
                {profile.linkedinText}
              </a>
              <a
                href={profile.githubUrl}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
              >
                {profile.githubText}
              </a>
            </div>

            <div className="mt-6 text-sm text-neutral-400">
              <span className="mr-4">📧 {profile.email}</span>
              <span>📞 {profile.phone}</span>
            </div>
          </div>

          {/* Side card */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="text-sm font-semibold text-white/90">Highlights</h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-300">
              <li>• React / TypeScript / Node.js full-stack delivery</li>
              <li>• Docker + Kubernetes production deployments</li>
              <li>• Testing (Jest, RTL) + Observability (OpenObserve)</li>
              <li>• Performance & build optimization (React 18, -30% build size)</li>
            </ul>
            <div className="mt-4 rounded-xl border border-white/10 bg-neutral-950/40 p-3 text-xs text-neutral-400">
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
        <div className="mt-6 space-y-4">
          {experience.map((job) => (
            <article key={job.role + job.company} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">
                  {job.role} · <span className="text-white/80">{job.company}</span>
                </h3>
                <p className="text-sm text-neutral-400">{job.meta}</p>
              </div>

              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-neutral-300">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-neutral-950/40 px-3 py-1 text-xs text-neutral-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.name} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-sm text-neutral-400">{p.meta}</p>
              </div>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-neutral-300">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-3">
                {p.links.map((l) => (
                  <a
                    key={l.text}
                    href={l.url}
                    className="text-sm underline decoration-white/20 underline-offset-4 hover:decoration-white/60"
                  >
                    {l.text}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-2xl font-semibold tracking-tight">Skills</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {Object.entries(skills).map(([k, list]) => (
            <div key={k} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-sm font-semibold text-white/90">{k.replaceAll("_", " ")}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {list.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/10 bg-neutral-950/40 px-3 py-1 text-xs text-neutral-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-2xl font-semibold tracking-tight">Education</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {education.map((e) => (
            <div key={e.degree} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold">{e.degree}</h3>
              <p className="mt-1 text-sm text-neutral-300">{e.school}</p>
              <p className="mt-1 text-sm text-neutral-400">{e.meta}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-4 py-12">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
          <p className="mt-3 text-neutral-300">
            If you’re hiring for Full-Stack / Frontend roles, feel free to reach out.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-xl bg-white text-neutral-950 px-4 py-2 text-sm font-medium hover:opacity-90"
            >
              {profile.email}
            </a>
            <a
              href={profile.linkedinUrl}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
            >
              {profile.linkedinText}
            </a>
            <a
              href={profile.githubUrl}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
            >
              {profile.githubText}
            </a>
          </div>
          <p className="mt-4 text-sm text-neutral-400">Phone: {profile.phone}</p>
        </div>

        <footer className="mt-10 pb-6 text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js + Tailwind.
        </footer>
      </section>
    </main>
  );
}

