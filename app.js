const concepts = {
  voltage: { title: "Mohamed Tarek — Voltage", theme: "#0d1312" },
  atlas: { title: "Mohamed Tarek — Bio-Atlas", theme: "#eee8d9" },
  signal: { title: "Mohamed Tarek — Signal / Form", theme: "#f4e849" }
};

const featured = [
  {
    id: "pawlogic", name: "PawLogic", category: "Veterinary AI · Health software",
    summary: "A bilingual veterinary hospital platform with a clinical workspace and multimodal AI clinical decision-support system.",
    tags: ["English + Arabic", "Clinical workspace", "Multimodal AI"],
    screens: [
      { src: "assets/pawlogic-01.webp", label: "Hospital homepage", alt: "PawLogic bilingual veterinary hospital homepage" },
      { src: "assets/pawlogic-02.webp", label: "Veterinary clinical desk", alt: "PawLogic veterinarian clinical desk with synthetic demo records" },
      { src: "assets/pawlogic-03.webp", label: "Renal assessment workflow", alt: "PawLogic renal ultrasound and lab assessment workflow using demo data" }
    ]
  },
  {
    id: "trainify", name: "Trainify", category: "SaaS · Fitness technology",
    summary: "A multi-tenant online coaching product bringing together a NestJS backend, Next.js web app, and Flutter mobile client with offline sync.",
    tags: ["NestJS API", "Next.js", "Flutter · Offline sync"],
    screens: [
      { src: "assets/trainify-01.webp", label: "Product overview", alt: "Trainify online trainer SaaS homepage" },
      { src: "assets/trainify-02.webp", label: "Coaching workspace", alt: "Trainify coaching features and coach-trainee workflows" },
      { src: "assets/trainify-03.webp", label: "Plan selection workflow", alt: "Trainify coach plans and trainee packages workflow" }
    ]
  },
  {
    id: "darak", name: "Darak", category: "Real estate · Full-stack web",
    summary: "A full-stack luxury real estate platform and administrative property-management system, built across related product iterations.",
    tags: ["Full-stack platform", "Property management", "Arabic-first UI"],
    screens: [
      { src: "assets/darak-01.webp", label: "Platform homepage", alt: "Darak Arabic luxury real estate platform homepage" },
      { src: "assets/darak-02.webp", label: "Residential catalogue", alt: "Darak residential property catalogue with search and filters" },
      { src: "assets/darak-03.webp", label: "Consultations hub", alt: "Darak real estate consultations and knowledge hub" }
    ]
  },
  {
    id: "retinaguard", name: "RetinaGuard AI", category: "Healthcare AI · Bioinformatics",
    summary: "A multi-platform diabetic-retinopathy screening system, combining a deep-learning classifier with mobile and web application components.",
    tags: ["Deep learning", "Computer vision", "Web + mobile"],
    screens: [
      { src: "assets/retinaguard-01.webp", label: "Screening overview", alt: "RetinaGuard AI diabetic-retinopathy screening landing page" },
      { src: "assets/retinaguard-02.webp", label: "Retinal analysis workspace", alt: "RetinaGuard AI retinal image analysis workspace" },
      { src: "assets/retinaguard-03.webp", label: "Clean analysis dashboard", alt: "RetinaGuard AI clinical analysis dashboard in its clean initial state" }
    ]
  },
  {
    id: "hyperion", name: "Hyperion PACS", category: "Medical software · Imaging AI",
    summary: "A desktop medical-imaging workstation and radiology workflow assistant, with image viewing and report-drafting tools.",
    tags: ["Electron.js", "DICOM / imaging", "Radiology workflow"],
    screens: [
      { src: "assets/hyperion-01.webp", label: "Diagnostic workspace", alt: "Hyperion radiology AI PACS diagnostic workspace" },
      { src: "assets/hyperion-02.webp", label: "Viewer · public-domain sample", alt: "Hyperion image viewer displaying a public-domain chest X-ray sample" }
    ]
  }
];

const archive = [
  { name: "MedAware AI", category: "Health AI · Medication information", summary: "Bilingual medication information, drug-interaction checking, and handwritten prescription-reading workflows.", tags: ["Arabic + English", "Medication information", "Prescription reader"], image: { src: "assets/medaware-01.webp", alt: "MedAware bilingual medication assistant homepage with 3D pill and molecule canvas" } },
  { name: "Egypt Real Estate Marketplace", category: "Web · Real estate", summary: "A property listing and discovery marketplace built with Next.js, Firebase, and Google Maps.", tags: ["Next.js", "Firebase", "Google Maps"] },
  { name: "Quran Recitation & AI Reflection App", category: "Web + Android", summary: "An Arabic Quran reading and audio-recitation app with AI-assisted tafsir and reflection workflows.", tags: ["Arabic", "Audio recitation", "Web + Android"] },
  { name: "Car Showroom Web App", category: "Web · Interactive product UI", summary: "An interactive automotive showroom built with React, Vite, Tailwind CSS, and Radix UI.", tags: ["React", "Vite", "Tailwind CSS"] },
  { name: "Canine CKD & Renal Ultrasound Models", category: "AI · Bioinformatics", summary: "A deep-learning and tabular machine-learning model suite for canine CKD detection and staging, plus renal-ultrasound abnormality classification.", tags: ["Deep learning", "Tabular ML", "Ultrasound"] },
  { name: "DermaScan AI", category: "Healthcare AI · Early concept", summary: "An early skin-cancer detection concept and system architecture, documented in project scaffolding and technical presentations.", tags: ["Concept", "System architecture", "Medical imaging"] },
  { name: "Glipizide vs. Repaglinide · Molecular Journey", category: "Bioinformatics · Scientific visualization", summary: "A Python pipeline for scientific molecular visualization and educational-film production comparing two medicines.", tags: ["Python", "Molecular visualization", "Scientific communication"] },
  { name: "Data Analysis Dashboard", category: "Data analysis · Business intelligence", summary: "A Power BI dashboard project using Excel and Power Query data preparation, interactive KPIs, slicers, and visual analytics.", tags: ["Power BI", "Power Query", "DAX"] },
  { name: "8-Bit ALU Simulator", category: "Computer science · C++17", summary: "A standalone 8-bit arithmetic logic unit simulator accompanied by a technical report, study guide, and flowchart.", tags: ["C++17", "Digital logic", "Technical report"] },
  { name: "C# Windows Forms & Database Apps", category: "Archived coursework", summary: "A collection of Windows Forms desktop applications and ASP.NET Core web exercises from foundational software-engineering and database coursework.", tags: ["C#", ".NET", "Databases"] },
  { name: "Coffee Shop Static Website", category: "Archived · Front-end", summary: "A static coffee-shop website built with vanilla HTML, CSS, and JavaScript.", tags: ["HTML", "CSS", "JavaScript"] }
];

const skills = ["Python", "JavaScript", "React", "Node.js", "FastAPI", "Electron.js", "Healthcare AI", "Bioinformatics", "Deep Learning", "Computer Vision", "Medical Imaging", "DICOM / PACS", "Power BI", "Power Query", "SQL", "Git / GitHub"];
const $ = (selector, root = document) => root.querySelector(selector);
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
const photo = `<img src="assets/mohamed-tarek-portrait.png" alt="Portrait of Mohamed Tarek" width="300" height="400" fetchpriority="high">`;
const voltagePhoto = `<img src="assets/mohamed-tarek-instagram-first.jpg" alt="Portrait of Mohamed Tarek" width="1440" height="1920" fetchpriority="high">`;

function modelPanel(kind = "full") {
  const className = kind === "badge" ? "model-panel atlas-model-badge" : "model-panel";
  return `<section class="${className}" aria-label="Interactive 3D workbench">
    <div class="model-panel-head"><span><i class="picker-pulse" aria-hidden="true"></i> Procedural 3D / live model</span><span id="model-coordinate">DNA · 01</span></div>
    <div class="model-stage"><canvas id="workbench-canvas" tabindex="0" aria-label="Interactive 3D scientific visualization. Drag to rotate, or use the arrow keys."></canvas><div class="canvas-fallback" aria-live="polite">Procedural visual model<br>DNA · CELL · NETWORK</div></div>
    <div class="model-panel-foot"><div><div class="model-name" id="model-title">Double helix</div><div class="model-caption" id="model-caption">A procedural biomolecule-inspired visualization.</div></div><div class="model-controls" role="group" aria-label="Choose 3D model"><button type="button" data-model="dna" aria-pressed="true">DNA</button><button type="button" data-model="cell" aria-pressed="false">CELL</button><button type="button" data-model="network" aria-pressed="false">AI</button></div></div>
    ${kind === "full" ? `<div class="model-instruction">Drag to rotate · scroll to move through the work</div>` : ""}
  </section>`;
}

function voltageHero() {
  return `<section id="top" class="voltage-hero reveal">
    <div class="voltage-copy">
      <div class="eyebrow"><i></i> AI student <span>/</span> independent developer</div>
      <h1 class="display-title"><span>Software</span><span>for the</span><span class="title-last"><em>human</em> side</span><span>of AI<span style="color:var(--accent-2)">.</span></span></h1>
      <p class="intro-copy">Mohamed Tarek works across healthcare AI, medical software, Bioinformatics, and full-stack products.</p>
      <div class="cta-row"><a class="cta primary" href="#work">See selected work <span aria-hidden="true">↓</span></a><a class="cta secondary" href="#contact">Get in touch <span aria-hidden="true">↗</span></a></div>
      <div class="hero-row"><span>01—05 <b>Selected projects</b></span><span>Independent work</span></div>
    </div>
    <div class="voltage-art" aria-label="Mohamed's portrait and a procedural scientific 3D model">
      <div class="voltage-photo">${voltagePhoto}<span class="photo-caption">Mohamed Tarek<small>AI student · independent developer</small></span></div>
      ${modelPanel("full")}
      <div class="voltage-stamp" aria-hidden="true">BIO<span>×</span>AI<small>WORKS / 2026</small></div>
    </div>
  </section>
  <div class="ticker-band" aria-label="Areas of work"><div class="ticker-track"><span>Healthcare AI</span><span>Bioinformatics</span><span>Medical software</span><span>Full-stack products</span><span>Healthcare AI</span><span>Bioinformatics</span><span>Medical software</span><span>Full-stack products</span></div></div>`;
}

function atlasHero() {
  return `<section id="top" class="atlas-hero reveal">
    <div class="atlas-portrait-column">
      <div class="atlas-orbit-disc" aria-hidden="true"></div>
      <div class="atlas-index"><span>FIELD NOTE 01</span><span>AI · BIO · SOFTWARE</span></div>
      <div class="atlas-specimen-card">${photo}<span class="photo-caption">Mohamed Tarek<small>Delta University · AI</small></span></div>
      ${modelPanel("badge")}
    </div>
    <div class="atlas-copy">
      <span class="overline">Portfolio / selected work / 2026</span>
      <div class="eyebrow"><i></i> A builder's field guide</div>
      <h1 class="display-title"><span>Curiosity,</span><span>put to</span><span><em>work.</em></span></h1>
      <p class="intro-copy">An AI student and independent developer exploring the space between biological data, healthcare, and useful software.</p>
      <div class="cta-row"><a class="cta primary" href="#work">Open the field notes <span aria-hidden="true">↓</span></a><a class="cta secondary" href="assets/mohamed-tarek-cv.pdf" download>CV · PDF <span aria-hidden="true">↗</span></a></div>
      <div class="atlas-mark">A portfolio of interfaces, models & systems — made independently.</div>
    </div>
  </section>`;
}

function signalHero() {
  return `<section id="top" class="signal-hero reveal">
    <div class="signal-hero-copy">
      <div class="eyebrow"><i></i> Mohamed Tarek / AI student / developer</div>
      <h1 class="display-title"><span>From</span><span class="title-accent">signal</span><span>to <em>software.</em></span></h1>
      <p class="intro-copy">Healthcare AI. Medical software. Full-stack products. A portfolio of work built independently by Mohamed Tarek.</p>
      <div class="cta-row"><a class="cta primary" href="#work">View the work <span aria-hidden="true">↘</span></a><a class="cta secondary" href="#contact">Contact <span aria-hidden="true">↗</span></a></div>
      <div class="signal-stats"><div class="signal-stat"><b>AI</b>Study / practice</div><div class="signal-stat"><b>BIO</b>Data / systems</div><div class="signal-stat"><b>UI</b>Interfaces / products</div></div>
      <div class="signal-telemetry"><span>Portfolio status</span><b>READY TO EXPLORE</b></div>
    </div>
    <div class="signal-hero-visual" aria-label="Mohamed's portrait and a procedural AI network model">
      <span class="signal-stamp">Independent work · 2026</span>
      <div class="signal-photo">${photo}<span class="photo-caption">Mohamed Tarek<small>Artificial Intelligence · Developer</small></span></div>
      ${modelPanel("full")}
    </div>
  </section>`;
}

function gallery(project) {
  const images = project.screens.map((s, i) => `<img src="${escapeHTML(s.src)}" alt="${escapeHTML(s.alt)}" ${i === 0 ? 'loading="eager"' : 'loading="lazy"'} ${i ? 'hidden' : ''} data-screen="${i}" width="1440" height="900">`).join("");
  const first = project.screens[0];
  return `<div class="gallery-stack"><div class="project-media" data-gallery="${project.id}">${images}</div><div class="gallery-bar"><span class="gallery-label">${escapeHTML(first.label)}</span><div class="gallery-controls"><button type="button" data-gallery-step="-1" aria-label="Previous ${escapeHTML(project.name)} screenshot">‹</button><span class="gallery-count" aria-live="polite">01 / ${String(project.screens.length).padStart(2,"0")}</span><button type="button" data-gallery-step="1" aria-label="Next ${escapeHTML(project.name)} screenshot">›</button></div></div></div>`;
}

function projectDetails(project, index, layout) {
  const body = `<div class="project-content">
    <div class="project-number"><span>${String(index+1).padStart(2,"0")} / 05</span><span>${escapeHTML(project.category)}</span></div>
    <h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.summary)}</p>
    <div class="tag-list">${project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
    <div class="solo-line">Built independently · solo project</div>
    <div class="gallery-hold">${gallery(project)}</div>
  </div>`;
  if (layout === "signal") return `<article class="project-card signal-card reveal" id="project-${project.id}" data-project-id="${project.id}"><div class="project-num-block">${String(index+1).padStart(2,"0")}</div>${body.replace('<div class="gallery-hold">','<div class="project-media-wrap gallery-hold">')}</article>`;
  return `<article class="project-card ${layout}-card reveal" id="project-${project.id}" data-project-id="${project.id}">${layout === "voltage" ? gallery(project) : ""}${body.replace('<div class="gallery-hold">','')}${layout === "atlas" ? `<div class="atlas-gallery-slot">${gallery(project)}</div>` : ""}</article>`;
}

function projectCard(project, index, layout) {
  if (layout === "signal") {
    const copy = `<div class="project-content"><div class="project-number"><span>FIELD ${String(index+1).padStart(2,"0")}</span><span>${escapeHTML(project.category)}</span></div><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.summary)}</p><div class="tag-list">${project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div><div class="solo-line">Built independently · solo project</div></div>`;
    return `<article class="project-card signal-card reveal" id="project-${project.id}" data-project-id="${project.id}"><div class="project-num-block">${String(index+1).padStart(2,"0")}</div>${copy}<div class="project-media-wrap">${gallery(project)}</div></article>`;
  }
  if (layout === "voltage") {
    return `<article class="project-card voltage-card reveal" id="project-${project.id}" data-project-id="${project.id}">${gallery(project)}<div class="project-content"><div class="project-number"><span>PROJECT ${String(index+1).padStart(2,"0")}</span><span>${escapeHTML(project.category)}</span></div><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.summary)}</p><div class="tag-list">${project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div><div class="solo-line">Built independently · solo project</div></div></article>`;
  }
  return `<article class="project-card atlas-card reveal" id="project-${project.id}" data-project-id="${project.id}">${gallery(project)}<div class="project-content"><div class="project-number"><span>SPECIMEN ${String(index+1).padStart(2,"0")}</span><span>${escapeHTML(project.category)}</span></div><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.summary)}</p><div class="tag-list">${project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div><div class="solo-line">Built independently · solo project</div></div></article>`;
}

function archiveSection() {
  const cards = archive.map((item, i) => `<article class="archive-card reveal">${item.image ? `<div class="archive-image"><img src="${escapeHTML(item.image.src)}" alt="${escapeHTML(item.image.alt)}" loading="lazy" width="1440" height="900"></div>` : ""}<span class="overline">${String(i+6).padStart(2,"0")} · ${escapeHTML(item.category)}</span><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.summary)}</p><div class="tag-list">${item.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div></article>`).join("");
  return `<details id="archive" class="archive-section reveal"><summary><span>Archive / 11 more projects</span><span class="archive-summary-note">All independent work · open index</span></summary><div class="archive-grid">${cards}</div></details>`;
}

function workSection(layout) {
  const cards = featured.map((project,i) => projectCard(project,i,layout)).join("");
  if (layout === "atlas") {
    const links = featured.map((p,i) => `<a href="#project-${p.id}" data-index-link="${p.id}"><span>${String(i+1).padStart(2,"0")}</span> ${escapeHTML(p.name)}</a>`).join("");
    return `<section id="work" class="work-section atlas-work"><aside class="atlas-work-aside"><span class="overline">Index / 01—05</span><h2>Selected work</h2><p>Five featured projects, across healthcare AI, software, and product engineering.</p><nav class="atlas-index-list" aria-label="Featured project index">${links}</nav></aside><div class="atlas-work-grid">${cards}</div></section>${archiveSection()}`;
  }
  if (layout === "signal") return `<section id="work" class="work-section signal-work"><div class="signal-work-head"><div><span class="overline">Manifest / five solo projects</span><h2 class="section-heading">Selected <em>work.</em></h2></div><p class="section-lede">The real project screens, in the order chosen for this portfolio.</p></div><div class="signal-manifest">${cards}</div>${archiveSection()}</section>`;
  return `<section id="work" class="work-section voltage-work"><div class="section-intro"><div><span class="overline">Selected work / 01—05</span><h2 class="section-heading">Built for <em>real work.</em></h2></div><p class="section-lede">Five featured solo projects. The interfaces shown are genuine project captures.</p></div><div class="voltage-list">${cards}</div>${archiveSection()}</section>`;
}

function aboutSection(layout) {
  const heading = layout === "atlas" ? `Questions, then <em>useful tools.</em>` : layout === "signal" ? `Work with a <em>human signal.</em>` : `Curiosity, connected to <em>care.</em>`;
  const copy = `I'm an Artificial Intelligence student at Delta University for Science and Technology and an independent developer. My work spans healthcare AI, medical imaging, Bioinformatics, and full-stack software.`;
  return `<section id="about" class="about-section"><div class="hero-row"><span>About / 01</span><span>AI · Bioinformatics · Software</span></div><div class="about-grid"><h2>${heading}</h2><div><p>${copy}</p><p>I enjoy taking an idea from its first structure to an experience people can understand and use.</p><span class="overline">Selected skills</span><div class="skills-wrap">${skills.map(s=>`<span>${escapeHTML(s)}</span>`).join("")}</div></div></div></section>`;
}

function educationSection() {
  return `<section id="education" class="education-section"><div class="hero-row"><span>Learning / 02</span><span>Education & training</span></div><div class="edu-grid"><div class="edu-item"><span class="edu-date">AI major · 2023–present</span><h3>Faculty of Artificial Intelligence</h3><p>Delta University for Science and Technology · Level 3 / Junior year</p></div><div><div class="edu-item"><span class="edu-date">Training · October 2025</span><h3>Data Analysis Training</h3><p>Microsoft Egypt, Kheir Misr & MCIT</p></div><div class="edu-item"><span class="edu-date">Certificates</span><p>ICDL · English B2 · Soft Skills · Marketing Fundamentals</p></div></div></div></section>`;
}

function contactSection(layout) {
  const title = layout === "atlas" ? "Let's make something useful." : layout === "signal" ? "Talk / build / learn." : "Let's build what's next.";
  return `<section id="contact" class="contact-section"><div><span class="overline">Contact / 03</span><h2>${escapeHTML(title)}</h2><p class="section-lede">Open to internships and entry-level opportunities in AI, healthcare software, and front-end development.</p></div><div class="contact-links"><a href="mailto:mt2036633@gmail.com">EMAIL <span>mt2036633@gmail.com ↗</span></a><a href="https://github.com/mody21tarek" target="_blank" rel="noreferrer">GITHUB <span>github.com/mody21tarek ↗</span></a><a href="https://www.linkedin.com/in/mohamed-tarek-827b48262" target="_blank" rel="noreferrer">LINKEDIN <span>mohamed-tarek ↗</span></a><a href="assets/mohamed-tarek-cv.pdf" download>CV · PDF <span>Download current CV ↗</span></a></div></section>`;
}

function renderConcept(name) {
  const hero = name === "voltage" ? voltageHero() : name === "atlas" ? atlasHero() : signalHero();
  const layout = name;
  return `<div class="concept-shell ${layout}">${hero}${workSection(layout)}${aboutSection(layout)}${educationSection()}${contactSection(layout)}<footer class="site-footer"><span>Mohamed Tarek · Independent work</span><span>AI / Bioinformatics / Software</span><a href="#top">Back to top ↑</a></footer></div>`;
}

const params = new URLSearchParams(location.search);
const requested = params.get("concept");
const currentConcept = Object.hasOwn(concepts, requested) ? requested : "voltage";
document.body.dataset.concept = currentConcept;
document.title = concepts[currentConcept].title;
$("meta[name='theme-color']").content = concepts[currentConcept].theme;
document.querySelectorAll("[data-concept-link]").forEach(link => {
  if (link.dataset.conceptLink === currentConcept) link.setAttribute("aria-current","page");
  else link.removeAttribute("aria-current");
});
const app = $("#app");
app.className = `concept-root ${currentConcept}`;
app.innerHTML = renderConcept(currentConcept);

// Galleries use the original supplied captures; keyboard users can activate the same buttons.
document.querySelectorAll("[data-gallery]").forEach(galleryNode => {
  const card = galleryNode.closest(".project-card");
  const images = [...galleryNode.querySelectorAll("img[data-screen]")];
  const bar = card?.querySelector(".gallery-bar");
  if (!bar || images.length < 2) return;
  let active = 0;
  const labels = featured.find(p => p.id === galleryNode.dataset.gallery).screens.map(s => s.label);
  const label = $(".gallery-label", bar), count = $(".gallery-count", bar);
  bar.querySelectorAll("[data-gallery-step]").forEach(button => button.addEventListener("click", () => {
    active = (active + Number(button.dataset.galleryStep) + images.length) % images.length;
    images.forEach((img, i) => { img.hidden = i !== active; if (i === active) img.loading = "eager"; });
    label.textContent = labels[active];
    count.textContent = `${String(active+1).padStart(2,"0")} / ${String(images.length).padStart(2,"0")}`;
  }));
});

// Scroll progress, active project index, and gentle reveal; content stays visible without observers.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const progressBar = $(".scroll-progress span");
let scrollFrame = 0;
function updateScrollState() {
  scrollFrame = 0;
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const progress = Math.min(1, Math.max(0, scrollY / max));
  document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
  if (progressBar) progressBar.style.width = `${progress*100}%`;
  const cards = [...document.querySelectorAll(".project-card")];
  if (!cards.length) return;
  const focusY = innerHeight * .48;
  let nearest = cards[0], dmin = Infinity;
  cards.forEach(card => {
    const r=card.getBoundingClientRect();
    const d=focusY<r.top?r.top-focusY:focusY>r.bottom?focusY-r.bottom:0;
    if(d<dmin){dmin=d;nearest=card;}
    if(card.classList.contains("voltage-card")) {
      if(reducedMotion.matches) card.style.removeProperty("--image-drift");
      else { const drift=Math.max(-1,Math.min(1,(innerHeight*.52-(r.top+r.height*.5))/innerHeight))*10; card.style.setProperty("--image-drift",`${drift.toFixed(2)}px`); }
    }
  });
  document.querySelectorAll("[data-index-link]").forEach(link => link.classList.toggle("is-current", link.dataset.indexLink === nearest.dataset.projectId));
  const activeName = nearest.querySelector("h3")?.textContent || "Selected work";
  document.querySelectorAll("[data-live-project]").forEach(node => node.textContent = activeName);
  document.querySelectorAll("[data-live-index]").forEach(node => node.textContent = String(featured.findIndex(p=>p.id===nearest.dataset.projectId)+1).padStart(2,"0"));
  document.querySelectorAll(".model-panel").forEach(panel => panel.style.setProperty("--scroll-y", reducedMotion.matches ? "0px" : `${-progress*16}px`));
}
window.addEventListener("scroll",()=>{if(!scrollFrame) scrollFrame=requestAnimationFrame(updateScrollState);},{passive:true});
window.addEventListener("resize",updateScrollState,{passive:true});
updateScrollState();
if (!reducedMotion.matches && "IntersectionObserver" in window) {
  document.body.classList.add("js-motion");
  const revealObserver = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target);}}),{threshold:.06,rootMargin:"0px 0px -24px 0px"});
  document.querySelectorAll(".reveal, .archive-card").forEach(node=>revealObserver.observe(node));
}

// Procedural Three.js models: a double helix, a stylized cell, and an abstract AI graph.
async function init3D() {
  const canvas = $("#workbench-canvas");
  const stage = canvas?.closest(".model-stage");
  if (!canvas || !stage) return;
  let THREE;
  try { const module = await import("./assets/three.module.min.js"); THREE = module.default || module; }
  catch { return; }
  let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:!reducedMotion.matches,powerPreference:"low-power"}); }
  catch { return; }
  const fallback = $(".canvas-fallback",stage);
  fallback.hidden = true;
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.45));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35,1,.1,40); camera.position.set(0,0,6.2);
  scene.add(new THREE.AmbientLight(0xffffff,1.7));
  const key = new THREE.PointLight(0xffffff,24,18); key.position.set(3,3,5); scene.add(key);
  const rim = new THREE.PointLight(0x52e8d0,10,16); rim.position.set(-3,-2,2); scene.add(rim);
  const root = new THREE.Group(); scene.add(root);
  const css = getComputedStyle(document.body);
  const colors = [css.getPropertyValue("--accent").trim()||"#d7ff38",css.getPropertyValue("--accent-2").trim()||"#42ddc0",css.getPropertyValue("--hot").trim()||"#ff7159"];
  const isVoltage = document.body.dataset.concept === "voltage";
  const material = (color,opts={}) => new THREE.MeshStandardMaterial({color,metalness:isVoltage?.46:.38,roughness:isVoltage?.25:.3,...opts});
  const pulseNodes=[], orbitalNodes=[];
  function clearRoot(){ pulseNodes.length=0; orbitalNodes.length=0; for(const child of [...root.children]){child.traverse?.(o=>{o.geometry?.dispose?.(); if(Array.isArray(o.material)) o.material.forEach(m=>m.dispose?.()); else o.material?.dispose?.();}); root.remove(child);} }
  function tube(points,radius,color,opacity=1){ const curve=new THREE.CatmullRomCurve3(points); const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,170,radius,7,false),material(color,{transparent:opacity<1,opacity,metalness:.28})); root.add(mesh); return mesh; }
  function ball(position,r,color,size=.07){ const obj=new THREE.Mesh(new THREE.SphereGeometry(size,16,12),material(color,{emissive:color,emissiveIntensity:.08})); obj.position.copy(position); root.add(obj); return obj; }
  function line(a,b,color,opacity=.45){ const geo=new THREE.BufferGeometry().setFromPoints([a,b]); root.add(new THREE.Line(geo,new THREE.LineBasicMaterial({color,transparent:true,opacity}))); }
  function makeDNA(){
    if(!isVoltage){
      const a=[],b=[],steps=44,height=2.65,twist=Math.PI*5.3;
      for(let i=0;i<=steps;i++){const t=i/steps,angle=t*twist,y=(t-.5)*height; a.push(new THREE.Vector3(Math.cos(angle)*.68,y,Math.sin(angle)*.68)); b.push(new THREE.Vector3(-Math.cos(angle)*.68,y,-Math.sin(angle)*.68)); if(i%4===0){line(a[i],b[i],colors[2],.55);ball(a[i],.035,colors[0],.055);ball(b[i],.035,colors[1],.055);}}
      tube(a,.025,colors[0]); tube(b,.025,colors[1]);
      const orbit=new THREE.Mesh(new THREE.TorusGeometry(1.18,.009,7,110),new THREE.MeshBasicMaterial({color:colors[2],transparent:true,opacity:.62})); orbit.rotation.set(.9,.35,.5); root.add(orbit);
      return;
    }
    const a=[],b=[],steps=56,height=2.8,twist=Math.PI*6.1;
    for(let i=0;i<=steps;i++){const t=i/steps,angle=t*twist,y=(t-.5)*height; a.push(new THREE.Vector3(Math.cos(angle)*.72,y,Math.sin(angle)*.72)); b.push(new THREE.Vector3(-Math.cos(angle)*.72,y,-Math.sin(angle)*.72)); if(i%4===0){line(a[i],b[i],colors[2],.62);const left=ball(a[i],.035,colors[0],.065),right=ball(b[i],.035,colors[1],.065);if(i%8===0){pulseNodes.push({mesh:left,phase:i*.23},{mesh:right,phase:i*.23+1.4});}}}
    tube(a,.032,colors[0]); tube(b,.032,colors[1]);
    const orbit=new THREE.Mesh(new THREE.TorusGeometry(1.2,.012,8,140),new THREE.MeshBasicMaterial({color:colors[2],transparent:true,opacity:.76})); orbit.rotation.set(.9,.35,.5); root.add(orbit); orbitalNodes.push({mesh:orbit,axis:"z",speed:.0022});
    const outer=new THREE.Mesh(new THREE.TorusGeometry(1.58,.008,7,160),new THREE.MeshBasicMaterial({color:colors[1],transparent:true,opacity:.43})); outer.rotation.set(1.08,-.42,.8); root.add(outer); orbitalNodes.push({mesh:outer,axis:"y",speed:-.0014});
    const satellitePath=new THREE.Group(); satellitePath.rotation.set(.68,.38,.22); root.add(satellitePath);
    const satellite=new THREE.Mesh(new THREE.SphereGeometry(.085,20,16),material(colors[2],{emissive:colors[2],emissiveIntensity:.55,roughness:.18})); satellite.position.set(1.58,0,0); satellitePath.add(satellite); orbitalNodes.push({mesh:satellitePath,axis:"z",speed:.009});
  }
  function makeCell(){
    const shell=new THREE.Mesh(new THREE.SphereGeometry(1.18,34,26),new THREE.MeshPhysicalMaterial({color:colors[1],transparent:true,opacity:.18,metalness:.16,roughness:.16,side:THREE.DoubleSide})); root.add(shell);
    const wire=new THREE.Mesh(new THREE.SphereGeometry(1.2,22,16),new THREE.MeshBasicMaterial({color:colors[0],wireframe:true,transparent:true,opacity:.32})); root.add(wire);
    const nucleus=ball(new THREE.Vector3(.05,.08,.08),.34,colors[2],.3);pulseNodes.push({mesh:nucleus,phase:0});
    const nwire=new THREE.Mesh(new THREE.SphereGeometry(.37,20,14),new THREE.MeshBasicMaterial({color:colors[0],wireframe:true,transparent:true,opacity:.8})); nwire.position.copy(nucleus.position); root.add(nwire);
    for(let i=0;i<7;i++){const angle=i*Math.PI*2/7; const p=new THREE.Vector3(Math.cos(angle)*(.72+(i%2)*.16),Math.sin(angle*1.6)*.58,Math.sin(angle)*.72); ball(p,.11,colors[i%2],.09); const ring=new THREE.Mesh(new THREE.TorusGeometry(.14,.012,6,26),new THREE.MeshBasicMaterial({color:colors[(i+1)%3],transparent:true,opacity:.8})); ring.position.copy(p); ring.rotation.set(angle,.5,angle); root.add(ring);}
    const orbit=new THREE.Mesh(new THREE.TorusGeometry(1.48,.012,6,100),new THREE.MeshBasicMaterial({color:colors[2],transparent:true,opacity:.5})); orbit.rotation.set(.8,.2,.55); root.add(orbit);
  }
  function makeNetwork(){
    const layers=[3,5,5,3],positions=[];
    layers.forEach((count,layer)=>{const list=[]; for(let i=0;i<count;i++){const x=(layer-1.5)*.92,y=(i-(count-1)/2)*.52,z=Math.sin(i*1.8+layer)*.18;const p=new THREE.Vector3(x,y,z);list.push(p);const node=ball(p,.04,colors[(i+layer)%3],(i+layer)%3===0?.105:.075);pulseNodes.push({mesh:node,phase:layer*.8+i*.55});}positions.push(list);});
    for(let k=0;k<positions.length-1;k++) positions[k].forEach((p,i)=>positions[k+1].forEach((q,j)=>{if((i+j+k)%2===0||k===1) line(p,q,colors[(i+j)%3],.34);}));
    const halo=new THREE.Mesh(new THREE.TorusGeometry(2.05,.008,6,120),new THREE.MeshBasicMaterial({color:colors[1],transparent:true,opacity:.48})); halo.rotation.set(.25,.8,.2); root.add(halo);
  }
  const models={dna:{label:"Double helix",note:"Procedural biomolecule-inspired form.",make:makeDNA,coord:"DNA · 01"},cell:{label:"Cell / organelle study",note:"A stylized 3D cell visualization.",make:makeCell,coord:"BIO · 02"},network:{label:"Learning network",note:"An abstract procedural AI network.",make:makeNetwork,coord:"AI · 03"}};
  let current="dna",dragging=false,lastX=0,lastY=0,raf=0,visible=true,scrollTurn=0;
  const draw=()=>renderer.render(scene,camera);
  function setModel(name){current=models[name]?name:"dna";clearRoot();models[current].make();root.rotation.set(.08,.2,0);$("#model-title").textContent=models[current].label;$("#model-caption").textContent=models[current].note;$("#model-coordinate").textContent=models[current].coord;document.querySelectorAll("[data-model]").forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.model===current)));draw();}
  function resize(){const w=Math.max(stage.clientWidth,2),h=Math.max(stage.clientHeight,2);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();draw();}
  const ro=new ResizeObserver(resize); ro.observe(stage); resize(); setModel(current);
  document.querySelectorAll("[data-model]").forEach(btn=>btn.addEventListener("click",()=>setModel(btn.dataset.model)));
  canvas.addEventListener("pointerdown",e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener("pointermove",e=>{if(!dragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;root.rotation.y+=dx*.008;root.rotation.x+=dy*.008;draw();});
  const stop=()=>dragging=false; canvas.addEventListener("pointerup",stop); canvas.addEventListener("pointercancel",stop); canvas.addEventListener("lostpointercapture",stop);
  canvas.addEventListener("keydown",e=>{const step=.12;if(e.key==="ArrowLeft")root.rotation.y-=step;else if(e.key==="ArrowRight")root.rotation.y+=step;else if(e.key==="ArrowUp")root.rotation.x-=step;else if(e.key==="ArrowDown")root.rotation.x+=step;else return;e.preventDefault();draw();});
  document.addEventListener("scroll",()=>{if(!reducedMotion.matches) scrollTurn=(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))*.2;},{passive:true});
  const observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;if(visible&&!reducedMotion.matches&&!raf)raf=requestAnimationFrame(animate);if(!visible&&raf){cancelAnimationFrame(raf);raf=0;}},{threshold:.02});observer.observe(stage);
  function animate(t){if(!visible||reducedMotion.matches){raf=0;return;} if(!dragging){root.rotation.y+=isVoltage?.0019:.0016;root.rotation.z=Math.sin(t*.0002)*.05+scrollTurn;} if(isVoltage){orbitalNodes.forEach(({mesh,axis,speed})=>{mesh.rotation[axis]+=speed;}); pulseNodes.forEach(({mesh,phase})=>{const pulse=1+.14*Math.sin(t*.0022+phase);mesh.scale.setScalar(pulse);});}draw();raf=requestAnimationFrame(animate);}
  if(!reducedMotion.matches) raf=requestAnimationFrame(animate);
  reducedMotion.addEventListener?.("change",e=>{if(e.matches&&raf){cancelAnimationFrame(raf);raf=0;draw();}else if(!e.matches&&visible&&!raf)raf=requestAnimationFrame(animate);});
}
init3D();
