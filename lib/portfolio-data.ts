// Edit the words on the portfolio here.

export type Project = {
  name: string
  kind: string
  /** Patch fabric: noir, ging, dots or wip (see app/sewing.css) */
  fabric: "noir" | "ging" | "dots" | "wip"
  /** Stitch sewn around the patch */
  stitch: "run" | "back" | "zig" | "cross" | "baste"
  about: string
  materials: string
  instructions: string
  result?: string
  /** SVG markup, drawn in a 320 x 240 box */
  art: string
}

export const linkedIn = "https://www.linkedin.com/in/sobia-naveed-b37981184"
export const gitHub = "https://github.com/sobianav"

export const projects: Project[] = [
  {
    name: "GLP-1 Medicaid Tracker",
    kind: "Data project, December 2026",
    fabric: "noir",
    stitch: "run",
    about:
      "Estimates current-quarter GLP-1 prescriptions for all 50 states and DC, about six months before Medicaid publishes the data.",
    materials: "Python, scikit-learn, SQLite, Streamlit",
    instructions:
      "Filtered 33M+ rows of CMS drug data and combined it with Google Trends, enrollment data and hand-collected state policy changes. Then trained gradient boosting and ridge models, with a rule for coverage cuts.",
    result:
      "Forecast error fell from 17.3% to 13.1% compared with a last-value baseline, tested on 1,004 forecasts with rolling-origin validation.",

    art: '<text x="20" y="26" font-size="18" font-weight="600" fill="#fff">Forecast error</text><path d="M20 204H300" stroke="#ffffff80" stroke-width="2"/><rect x="42" y="74" width="100" height="130" fill="#b56a7f"/><rect x="178" y="105.600" width="100" height="98.400" fill="#f4bccb"/><g font-size="28" font-weight="600" fill="#fff" text-anchor="middle"><text x="92" y="63">17.3%</text><text x="228" y="94">13.1%</text></g><g font-size="17" fill="#fff" text-anchor="middle"><text x="92" y="228">Baseline</text><text x="228" y="228">My models</text></g>',
  },
  {
    name: "Deploy diagnostics toolbar",
    kind: "Technology internship at Comcast, May to August 2026",
    fabric: "ging",
    stitch: "zig",
    about:
      "A read-only toolbar for Comcast’s My Account web platform. It shows developers which commit, branch and release is running in dev, QA and staging, and when it was deployed.",
    materials: "Node.js, JavaScript, Bash, Git, GitHub REST API",
    instructions:
      "A postbuild script collects the build details and the deploy scripts stamp the time, so one build can move between environments without a rebuild. The toolbar only loads in lower environments, so production stays unchanged.",
    result:
      "Shipped through multiple merged pull requests and presented as my intern capstone. Developers no longer have to check Git and CI logs by hand to see what’s running.",

    art: '<rect x="10" y="14" width="300" height="212" rx="10" fill="#17030a"/><rect x="18" y="44" width="284" height="174" rx="4" fill="#fbeff2"/><g fill="#f4bccb"><circle cx="28" cy="29" r="5"/><circle cx="44" cy="29" r="5"/><circle cx="60" cy="29" r="5"/></g><rect x="34" y="60" width="120" height="14" rx="7" fill="#d3b5bd"/><rect x="34" y="86" width="252" height="46" rx="5" fill="#eed9de"/><rect x="18" y="146" width="284" height="72" fill="#83234a"/><g font-size="16" font-weight="600" fill="#fff"><circle cx="38" cy="166" r="5" fill="#f4bccb"/><text x="52" y="172">Commit</text><circle cx="178" cy="166" r="5" fill="#f4bccb"/><text x="192" y="172">Branch</text><circle cx="38" cy="196" r="5" fill="#f4bccb"/><text x="52" y="202">Release</text><circle cx="178" cy="196" r="5" fill="#f4bccb"/><text x="192" y="202">Deployed</text></g>',
  },
  {
    name: "AI document search",
    kind: "Fellowship at Outamation, August to December 2025",
    fabric: "dots",
    stitch: "cross",
    about:
      "Worked on AI-powered search pipelines that pull answers out of documents, as part of a remote workflow automation externship.",
    materials: "Retrieval-augmented generation (RAG), open-source LLM frameworks",
    instructions:
      "Tested AI models, extracted data from documents, and tested and refined the frameworks behind the pipelines to improve response accuracy, retrieval quality and speed.",

    art: '<g transform="rotate(-7 110 120)"><rect x="46" y="28" width="132" height="176" rx="6" fill="#d98ba0"/></g><rect x="70" y="26" width="138" height="184" rx="6" fill="#fbeff2"/><g stroke="#cda9b3" stroke-width="8" stroke-linecap="round"><path d="M90 56H160M90 80H186M90 104H186M90 152H186M90 176H150"/></g><path d="M90 128H186" stroke="#c9446c" stroke-width="12" stroke-linecap="round"/><path d="M242 178L284 220" stroke="#17030a" stroke-width="18" stroke-linecap="round"/><circle cx="210" cy="142" r="48" fill="#f4bccb" fill-opacity=".35" stroke="#17030a" stroke-width="11"/>',
  },
  {
    name: "This portfolio",
    kind: "Website, still in progress",
    fabric: "wip",
    stitch: "baste",
    about: "The page you’re scrolling through. It’s only basted on for now, so expect a few raw edges.",
    materials: "HTML, CSS, JavaScript, SVG, Claude Code",
    instructions:
      "The seam is drawn from the page’s own layout, so the thread finds a new route on any screen size. Scroll back up and it unpicks itself.",

    art: '<path d="M20 130C70 10 150 30 150 120S70 220 90 130 230 20 250 110 170 230 170 140 260 60 300 150" fill="none" stroke="#00000048" stroke-width="15" transform="translate(3 6)"/><path d="M20 130C70 10 150 30 150 120S70 220 90 130" fill="none" stroke="#c9446c" stroke-width="13" stroke-linecap="round"/><path d="M90 130C110 40 230 20 250 110S170 230 170 140 260 60 300 150" fill="none" stroke="#f4bccb" stroke-width="13" stroke-linecap="round"/>',
  },
]

export const skills: { name: string; color: string; holes: 2 | 4 }[] = [
  { name: "Python", color: "#8f1f45", holes: 4 },
  { name: "Java", color: "#6d1230", holes: 2 },
  { name: "HTML and CSS", color: "#8f2a4d", holes: 4 },
  { name: "JavaScript", color: "#a83c60", holes: 2 },
  { name: "TypeScript", color: "#8f1f45", holes: 4 },
  { name: "C", color: "#6d1230", holes: 2 },
  { name: "React", color: "#8f2a4d", holes: 4 },
  { name: "Node.js", color: "#a83c60", holes: 2 },
  { name: "Next.js", color: "#8f1f45", holes: 4 },
  { name: "Firebase", color: "#6d1230", holes: 2 },
  { name: "Git", color: "#8f2a4d", holes: 4 },
  { name: "Vercel", color: "#a83c60", holes: 2 },
]
