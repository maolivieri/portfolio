import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { getUserLocale } from "@/services/locale";
import { GithubIcon } from "@/icons/github";
import { LinkedinIcon } from "@/components/contact-section/icons/linkedin";
import { CopyEmail, Demo, Navigation, RevealFallback } from "./controls";
import { Icon } from "./icons";

const github = "https://github.com/maolivieri";
const linkedin = "https://www.linkedin.com/in/matheusolivieri/";
const email = "matheus.olivieri@yahoo.com";
const sections = ["overview", "experience", "projects", "contact"] as const;

const jobs = [
  {
    id: "rv",
    company: "Red Ventures",
    via: "BairesDev",
    from: 2025,
    to: null,
    stack: "Next.js · Node.js · TypeScript · AWS · MCP · GitHub Actions",
  },
  {
    id: "bmw",
    company: "BMW Group",
    via: "Zallpy Digital",
    from: 2022,
    to: 2025,
    stack: "React · Node.js · GraphQL · MongoDB · ETL",
  },
  {
    id: "bepoz",
    company: "Bepoz",
    via: null,
    from: 2017,
    to: 2022,
    stack: "React · React Native · REST APIs · SQL",
  },
] as const;

function Clients() {
  return (
    <div className="brands">
      <a href="#rv" aria-label="Red Ventures" className="brand rv">
        <Image
          loading="eager"
          src="/brands/red-ventures.webp"
          width={70}
          height={40}
          alt=""
          unoptimized
        />
        Red Ventures
      </a>
      <a href="#bmw" className="brand bmw">
        <Image loading="eager" src="/brands/bmw.svg" width={42} height={43} alt="" />
        BMW Group
      </a>
      <a href="#bepoz" className="brand bepoz">
        <Image loading="eager" src="/brands/bepoz.svg" width={102} height={36} alt="Bepoz" />
      </a>
    </div>
  );
}

function Workflow() {
  return (
    <div className="project-art workflow" aria-hidden="true">
      <div className="terminal">
        <div className="terminal-bar">
          <i />
          <i />
          <i />
          agentic-dev-harness
        </div>
        <div>
          <p>
            <b>❯</b> gh issue edit 42 --add-label <em>agent:refine</em>
          </p>
          <p>
            <b>✓</b> Refine issue <span>#42</span>
          </p>
          <p>
            <b>✓</b> Implement changes
          </p>
          <p>
            <b>✓</b> Run tests &amp; review
          </p>
          <p>
            <em>→</em> Ready for human review <span>_</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default async function Portfolio() {
  const [t, a, locale] = await Promise.all([
    getTranslations("portfolio"),
    getTranslations("a11y"),
    getUserLocale(),
  ]);
  return (
    <>
      <a href="#main" className="skip">
        {a("skipToContent")}
      </a>
      <Navigation
        locale={locale}
        links={sections.map((id) => ({ id, label: t(id) }))}
        labels={{
          menu: t("menu"),
          resume: t("resume"),
          download: a("resume"),
          navigation: a("mainNavigation"),
        }}
      />
      <main id="main">
        <RevealFallback />
        <section className="intro wrap" id="overview" aria-labelledby="name">
          <div className="hero">
            <div className="identity">
              <p className="location">
                <span />
                {t("location")}
                <i />
                {t("remote")}
              </p>
              <h1 id="name">
                Matheus
                <br />
                Olivieri<span>.</span>
              </h1>
              <p className="role">{t("role")}</p>
              <p className="summary">{t("intro")}</p>
              <div className="actions">
                <a className="primary" href="#contact">
                  {t("cta")} <Icon name="upRight" />
                </a>
                <a
                  className="social"
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub (${a("newTab")})`}
                >
                  <GithubIcon />
                </a>
                <a
                  className="social"
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={a("linkedin")}
                >
                  <LinkedinIcon />
                </a>
              </div>
            </div>
            <div className="portrait">
              <Image src="/matheus-olivieri.webp" alt="Matheus Olivieri" width={1254} height={1254} preload unoptimized />
            </div>
          </div>
          <div className="strip">
            <span className="caption">{t("clients")}</span>
            <Clients />
            <a className="round scroll" href="#experience" aria-label={t("scroll")}>
              <Icon name="down" />
            </a>
          </div>
        </section>

        <section className="wrap chapter" id="experience" aria-labelledby="experience-title">
          <h2 className="reveal" id="experience-title">
            {t("experience")}
            <span>.</span>
          </h2>
          {jobs.map((job) => (
            <article className="job reveal" id={job.id} key={job.id}>
              <div>
                <p className="dates">
                  {job.from} — {job.to ?? t("present")}
                </p>
                <h3>{job.company}</h3>
                <p className="via">{job.via ? `via ${job.via}` : t("bepoz.location")}</p>
              </div>
              <div className="work">
                <h4>{job.id === "bepoz" ? t("bepoz.role") : t("role")}</h4>
                <p>{t(`${job.id}.summary`)}</p>
                <details>
                  <summary>
                    {t("details")}
                    <Icon name="plus" />
                  </summary>
                  <p>{t(`${job.id}.detail`)}</p>
                  <p className="stack">{job.stack}</p>
                </details>
              </div>
            </article>
          ))}
        </section>

        <section className="wrap chapter" id="projects" aria-labelledby="projects-title">
          <h2 className="reveal" id="projects-title">
            {t("selected")}
            <span>.</span>
          </h2>
          <div className="projects">
            <article className="project reveal">
              <Workflow />
              <h3>agentic-dev-harness</h3>
              <p>{t("harness")}</p>
              <a
                className="action"
                href={`${github}/agentic-dev-harness`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("repo")} <Icon name="upRight" />
              </a>
            </article>
            <article className="project reveal">
              <div className="project-art gullie">
                <Image
                  src="/projects/gullie-app.png"
                  alt="Gullie"
                  fill
                  sizes="(max-width: 740px) 100vw, 560px"
                />
              </div>
              <h3>Gullie</h3>
              <p>{t("gullie")}</p>
              <Demo play={t("demo")} close={t("close")} />
            </article>
          </div>
        </section>

        <section id="contact" className="wrap chapter" aria-labelledby="contact-title">
          <div className="contact reveal">
            <h2 id="contact-title">
              {t("talk")}
              <span>.</span>
            </h2>
            <p>{t("availability")}</p>
            <div className="email">
              <a href={`mailto:${email}`}>{email}</a>
              <CopyEmail email={email} label={t("copy")} copied={t("copied")} />
            </div>
            <div className="networks">
              <a className="action" href={linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <Icon name="upRight" />
              </a>
              <a className="action" href={github} target="_blank" rel="noopener noreferrer">
                GitHub <Icon name="upRight" />
              </a>
              <a className="action" href="/Matheus_Olivieri_Resume.pdf" download>
                {t("resume")} <Icon name="download" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Matheus Olivieri</span>
        <a href="/legacy">{t("legacy")}</a>
        <a className="round" href="#overview" aria-label={t("top")}>
          <Icon name="up" />
        </a>
      </footer>
    </>
  );
}
