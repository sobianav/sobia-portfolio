import type { Metadata } from "next"
import { Bodoni_Moda, Jost } from "next/font/google"
import { Seam } from "@/components/seam"
import { type Project, gitHub, linkedIn, projects, skills } from "@/lib/portfolio-data"
import "./sewing.css"

const jost = Jost({ subsets: ["latin"], variable: "--font-jost" })
const bodoni = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], variable: "--font-bodoni" })

export const metadata: Metadata = {
  title: "Sobia Naveed",
  description:
    "Sobia Naveed builds web tools and data projects, from developer tooling to forecasting models.",
}

function Patch({ project: p }: { project: Project }) {
  return (
    <article className={`patch loop ${p.fabric}`} data-s={p.stitch}>
      <svg viewBox="0 0 320 240" aria-hidden="true" dangerouslySetInnerHTML={{ __html: p.art }} />
      <div className="txt">
        <em>{p.kind}</em>
        <h3>{p.name}</h3>
        <p>{p.about}</p>
        <details>
          <summary>Open the pattern</summary>
          <p>
            <b>Materials:</b> {p.materials}
          </p>
          <p>
            <b>Instructions:</b> {p.instructions}
          </p>
          {p.result && (
            <p>
              <b>The finished fit:</b> {p.result}
            </p>
          )}
        </details>
      </div>
      <i className="pin a" />
      <i className="pin b" />
    </article>
  )
}

function SkillButton({ name, color, holes }: (typeof skills)[number]) {
  const spots =
    holes === 4
      ? [
          [48, 48],
          [72, 48],
          [48, 72],
          [72, 72],
        ]
      : [
          [45, 60],
          [75, 60],
        ]
  return (
    <div>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="63" cy="66" r="56" fill="#00000050" />
        <circle cx="60" cy="60" r="56" fill={color} />
        <circle cx="60" cy="60" r="55" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
        <circle cx="60" cy="60" r="41" fill="#a07a86" fillOpacity=".45" />
        <circle cx="60" cy="60" r="39.5" fill={color} />
        {spots.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#17030a" />
        ))}
      </svg>
      {name}
    </div>
  )
}

export default function Portfolio() {
  return (
    <div className={`sewing ${jost.variable} ${bodoni.variable}`}>
      <main id="top">
        <svg
          className="tissue"
          viewBox="0 0 1200 900"
          preserveAspectRatio="xMidYMin slice"
          aria-hidden="true"
        >
          {[0, 16, 32].map((o, i) => (
            <path
              key={o}
              strokeDasharray={["none", "12 6", "3 6"][i]}
              d={`M${720 - o} ${60 - o / 2}Q760 ${190 - o} ${900 - o / 3} ${190 - o}L${1050 + o} ${120 - o}Q${1010 + o} 300 ${1150 + o} ${360 - o / 2}Q${1090 + o} 560 ${1130 + o} ${800 + o}H${720 - o}Z`}
            />
          ))}
          <path
            d="M-20 700C260 640 520 840 820 760S1140 700 1240 730M-20 714C260 654 520 854 820 774S1140 714 1240 744"
            strokeDasharray="14 7"
          />
          <text x="880" y="106">
            Front, cut 2
          </text>
        </svg>
        <nav aria-label="Main">
          <a href="#top">Sobia Naveed</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <section className="hero">
          <div>
            <h1>
              Sobia
              <br />
              Naveed
            </h1>
            <svg className="under" viewBox="0 0 420 26" aria-hidden="true">
              <path
                d="M6 14Q110 2 210 13T414 11"
                fill="none"
                stroke="var(--thread)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="15 10"
              />
            </svg>
            <p>
              I build web tools and data projects, from developer tooling to forecasting models. Away from the
              screen, I sew.
            </p>
            <small>
              B.S. in Computer Science, Rutgers University, December 2026. Scroll to start sewing.
            </small>
          </div>
          <svg id="spool" viewBox="0 0 320 380" aria-hidden="true">
            <defs>
              <linearGradient id="r">
                <stop stopColor="#ffe6ec" />
                <stop offset=".45" stopColor="#f4bccb" />
                <stop offset="1" stopColor="#b0647b" />
              </linearGradient>
              <linearGradient id="w">
                <stop stopColor="#9c2750" />
                <stop offset="1" stopColor="#4a0d24" />
              </linearGradient>
              <clipPath id="k">
                <path d="M58 78Q44 190 58 304Q160 340 262 304Q276 190 262 78Q160 112 58 78Z" />
              </clipPath>
            </defs>
            <ellipse cx="180" cy="342" rx="150" ry="34" fill="#00000048" />
            <path d="M22 300V322A138 38 0 0 0 298 322V300Z" fill="url(#w)" />
            <ellipse cx="160" cy="300" rx="138" ry="38" fill="#5e1230" />
            <path d="M58 78Q44 190 58 304Q160 340 262 304Q276 190 262 78Q160 112 58 78Z" fill="url(#r)" />
            <g id="wind" clipPath="url(#k)" fill="none" stroke="#8a3f56" strokeOpacity=".42" strokeWidth="2">
              {Array.from({ length: 30 }, (_, i) => (
                <path key={i} d={`M40 ${72 + i * 8.5}Q160 ${108 + i * 8.5} 280 ${70 + i * 8.5}`} />
              ))}
            </g>
            <path d="M22 54V74A138 38 0 0 0 298 74V54Z" fill="url(#w)" />
            <ellipse cx="160" cy="54" rx="138" ry="38" fill="#8a2147" />
            <ellipse cx="160" cy="54" rx="104" ry="27" fill="#f0cbd4" />
            <ellipse cx="160" cy="54" rx="30" ry="9" fill="#17030a" />
          </svg>
        </section>
        <section className="head lane" id="projects">
          <h2>Projects and work</h2>
          <p>
            Each one is pinned in place until the needle gets there. Open a pattern to see what it’s made of
            and how it came together.
          </p>
        </section>
        <section id="list">
          {projects.map((p) => (
            <Patch key={p.name} project={p} />
          ))}
        </section>
        <section className="head lane" id="skills">
          <h2>Skills</h2>
          <p>
            I also work with Postman, Claude Code and Replit AI, and I’m an AWS Certified Cloud Practitioner.
          </p>
        </section>
        <section>
          <div className="tin" id="tin">
            {skills.map((k) => (
              <SkillButton key={k.name} {...k} />
            ))}
          </div>
        </section>
        <section className="about" id="about">
          <div className="bio">
            <h2>About me</h2>
            <p>
              I studied computer science at Rutgers University and finished in December 2026. I’ve shipped
              developer tooling at Comcast, worked on AI search pipelines at Outamation and built my own
              forecasting tool from public health data.
            </p>
            <p>Sewing is my hobby, which is why a thread holds this page together.</p>
            <h3>In the community</h3>
            <p>
              <b>Community Head, Muslim Tech Collaborative</b>
              <br />
              Since September 2024. I take part in mentorship and networking events for Muslims in tech, and I
              organized a hackathon and raised $1.2K through outreach.
            </p>
            <p>
              <b>Marketing Lead, Thaakat Foundation</b>
              <br />
              Since September 2024. I lead campus-wide marketing and design digital content for events that
              have raised $10K+.
            </p>
          </div>
          <div className="label loop">
            <strong>
              Made at
              <br />
              Rutgers University
            </strong>
            <svg viewBox="0 0 260 56" role="img" aria-label="Laundry care symbols">
              <path d="M6 16l6 32h38l6-32M6 18q8 8 16 0t16 0t18 0M92 48l22-38l22 38ZM100 22l28 24M128 22l-28 24M156 46h48l-6-22q-2-6-8-6h-20M156 46q2-18 20-18h22M176 38h.1M186 38h.1M216 8h40v40h-40Z" />
              <circle cx="236" cy="28" r="15" />
            </svg>
            <p>
              B.S. in Computer Science
              <br />
              New Brunswick, NJ
              <br />
              GPA 3.5, Dean’s List
            </p>
            <p>Wash gently. Iron out bugs while warm.</p>
          </div>
        </section>
        <section className="contact" id="contact">
          <div className="say">
            <h2>Let’s make something</h2>
            <p>
              Have a role, a project or a very good fabric shop to tell me about? I’d love to hear from you.
            </p>
            <p className="links">
              <a href={linkedIn}>LinkedIn</a>
              <a href={gitHub}>GitHub</a>
            </p>
          </div>
          <button id="copy">
            <svg viewBox="0 0 220 220" aria-hidden="true">
              <circle cx="114" cy="118" r="100" fill="#2e0613" />
              <circle cx="110" cy="110" r="100" fill="#a83c60" />
              <circle cx="110" cy="110" r="100" fill="none" stroke="#d98ba0" strokeWidth="3" />
              <circle cx="110" cy="110" r="74" fill="#6d1230" />
              <circle cx="110" cy="112" r="71" fill="#8f2a4d" />
              <g fill="#17030a">
                <circle cx="86" cy="86" r="11" />
                <circle cx="134" cy="86" r="11" />
                <circle cx="86" cy="134" r="11" />
                <circle cx="134" cy="134" r="11" />
              </g>
              <path
                className="x"
                d="M86 86L134 134M134 86L86 134"
                stroke="#f4bccb"
                strokeWidth="9"
                strokeLinecap="round"
              />
            </svg>
            <span id="msg" aria-live="polite">
              Copy my LinkedIn link
            </span>
          </button>
          <small>Sewn together by Sobia Naveed. No fabric was wasted.</small>
        </section>
        <svg id="seam" aria-hidden="true"></svg>
        <div id="needle" aria-hidden="true">
          <svg viewBox="0 0 124 20">
            <path d="M6 15Q40 19 118 13" stroke="#00000050" strokeWidth="4" fill="none" />
            <path
              d="M4 10Q4 4 16 4Q60 5 122 10Q60 15 16 16Q4 16 4 10Z"
              fill="#e9dee1"
              stroke="#7a5e66"
              strokeWidth="1.2"
            />
            <path d="M18 6.500Q60 7 112 9.500" stroke="#fff" strokeWidth="2" fill="none" />
            <ellipse cx="17" cy="10" rx="8" ry="2.600" fill="#17030a" />
            <path d="M14 10H2" stroke="#f4bccb" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      </main>
      <button id="bob" aria-label="Back to the top">
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="42" cy="43" r="36" fill="#00000050" />
          <g id="spin">
            <circle cx="40" cy="40" r="36" fill="#e9dee1" stroke="#7a5e66" strokeWidth="1.500" />
            <circle id="yarn" cx="40" cy="40" r="31" fill="#f4bccb" />
            <g id="rings" fill="none" stroke="#b0647b" strokeWidth="1.200">
              {[14, 18, 22, 26, 30].map((r) => (
                <circle key={r} cx="40" cy="40" r={r} strokeDasharray={`${r * 1.7} 5`} />
              ))}
            </g>
            <circle cx="40" cy="40" r="10" fill="#f6eef0" stroke="#7a5e66" />
            <circle cx="40" cy="40" r="4" fill="#17030a" />
            <g fill="#7a5e66">
              <circle cx="40" cy="7.500" r="2" />
              <circle cx="68" cy="56" r="2" />
              <circle cx="12" cy="56" r="2" />
            </g>
          </g>
        </svg>
      </button>

      <Seam />
    </div>
  )
}
