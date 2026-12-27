const featured = [
  {
    id: "pawlogic", name: "PawLogic Smart Veterinary Hospital", category: "Veterinary AI · Research prototype",
    summary: "Bilingual veterinary-hospital prototype with owner, veterinarian, and administrator workspaces, connecting canine CKD and renal-ultrasound decision-support workflows. Outputs require veterinarian review; the system is not clinically validated.",
    details: [
      "Arabic/English full-stack prototype with separate Owner, Vet, and Admin workspaces, a SQLite electronic health record, and a Python FastAPI AI service.",
      "Combines canine CKD and IRIS workflows with renal-ultrasound analysis, imaging explainability, longitudinal records, and rule-based pharmacy support.",
      "The URI-CADS EfficientNet-B0 ultrasound model reported 61.83% validation Macro AP and 82.05% mean validation ROC-AUC on 301 validation scans. The separate 291-image test split was held out and not evaluated in the audited notebook.",
      "Prototype decision support only—not a clinically validated diagnostic system. Dataset provenance and individual contribution split remain to be confirmed."
    ], tags: ["Arabic + English RTL", "React · TypeScript", "Express · SQLite", "FastAPI · PyTorch"],
    visuals: []
  },
  {
    id: "trainify", name: "Trainify / FitPro Coach (rebrand in progress)", category: "Fitness coaching · Prototype",
    summary: "Coaching platform prototype for workout and nutrition plans, check-ins, goals, and coach–trainee messaging. Web/backend workflows are implemented; production deployment was not verified.",
    details: [
      "Trainify is the current web-facing brand, while FitPro Coach remains in backend, mobile, database, and deployment artifacts; the rebrand is in progress.",
      "The codebase includes a Next.js/TypeScript web app and a NestJS backend using PostgreSQL, with Redis and an in-memory fallback.",
      "Web chat uses HTTP polling; Socket.IO/WebSocket real-time chat is not implemented.",
      "The Flutter project is an early UI prototype with limited local Hive storage for queued water-intake entries; server sync is not implemented.",
      "Food scanning uses third-party APIs with simulation fallbacks. No model-accuracy benchmark or production deployment was verified; security hardening is incomplete."
    ], tags: ["Next.js · TypeScript", "NestJS", "PostgreSQL · Redis", "Flutter · early shell"],
    visuals: [
      {src:"assets/source-evidence/03_trainify_workflow.webp",alt:"Trainify account-creation form prototype with role selector",label:"Prototype screen · account creation"}
    ]
  },
  {
    id: "darak", name: "Darak Real Estate Platform", category: "Real estate · Full-stack prototype",
    summary: "Arabic RTL property-discovery platform and CMS/CRM with admin and sales workspaces, listing management, PDF brochures, lead capture, and an asynchronous Google Sheets sync workflow. Public deployment is unconfirmed.",
    details: [
      "React/TypeScript frontend with an Express backend, PostgreSQL, and Prisma; the verified data model contains 17 models.",
      "Implements property catalog and listing workflows, media and PDF brochure management, brochure-gated lead capture, and admin/sales workspaces.",
      "An asynchronous worker is designed to synchronize CRM leads to Google Sheets with retries and logs; a simulation fallback exists, so live sync use was not established.",
      "The contact form displays a success toast; backend or email delivery was not verified. Automated tests were not rerun during the audit, so their current pass status is unverified; a prior Playwright roles test failed. Public deployment and real-world use remain unconfirmed."
    ], tags: ["Arabic RTL", "React · TypeScript", "Express · PostgreSQL", "Prisma · Cloudinary"],
    visuals: [
      {src:"assets/source-evidence/01_darak_home.webp",alt:"Darak Arabic RTL real-estate home page",label:"Product screenshot · home"},
      {src:"assets/source-evidence/02_darak_residential_catalog.webp",alt:"Darak property catalog with listing filters",label:"Product screenshot · catalog"},
      {src:"assets/source-evidence/03_darak_consultations.webp",alt:"Darak consultations and information page",label:"Product screenshot · consultations"}
    ]
  },
  {
    id: "retinaguard", name: "RetinaGuard AI", category: "Healthcare AI · Research prototype",
    summary: "Educational/research workflow for five-class diabetic-retinopathy classification from fundus images, using an audited EfficientNet-B0 pipeline with Grad-CAM. It is not clinically validated or intended for standalone diagnosis.",
    details: [
      "The audited dataset contains 3,662 APTOS 2019 fundus images (2,562 training, 731 validation, and 369 held-out test images). The primary PyTorch model is EfficientNet-B0 with four-way flip test-time augmentation and Grad-CAM.",
      "The React/TypeScript and FastAPI workflow includes SQLite scan history and bilingual review/referral features.",
      "The test set showed limited recall for severe (5.0%) and proliferative (10.0%) disease stages; the project is for education, demonstration, and research—not standalone diagnosis.",
      "B3 artifacts exist, but the primary app uses B0. A partial B3 run and defense-deck metrics do not establish verified B3 performance. No clinical validation was found."
    ], tags: ["PyTorch · EfficientNet-B0", "Grad-CAM", "React · FastAPI", "Fundus imaging"],
    visuals: [
      {src:"assets/source-evidence/02_retinaguard_analyze.webp",alt:"RetinaGuard fundus-image analysis workflow",label:"Product screenshot · analysis"},
      {src:"assets/source-evidence/03_retinaguard_dashboard.webp",alt:"RetinaGuard scan-history dashboard",label:"Product screenshot · dashboard"}
    ]
  },
  {
    id: "hyperion", name: "Hyperion Radiology AI", category: "Medical software · Local prototype",
    summary: "Local Windows imaging prototype for common raster images and supported uncompressed 8/16-bit monochrome DICOM, with Gemini-assisted report drafts. Non-clinical; generated reports require physician review.",
    details: [
      "Electron application wrapping a local Node.js/Express server, with a client-side Canvas viewer for supported uncompressed 8/16-bit monochrome DICOM and common raster formats.",
      "Gemini API generates draft reports and report-context chat; uploaded images and entered case/report context are sent to Google. Do not use real patient information.",
      "Case history is stored in a local plaintext JSON archive. De-identification and archive encryption are not implemented; no PACS, DICOMweb, HL7, or EHR integration was verified.",
      "No clinical validation or automated tests were found. This is not production-ready, and generated reports require physician review."
    ], tags: ["Electron · Node.js", "Express", "DICOM · Canvas", "Gemini API"],
    visuals: []
  }
];

const archive = [
  {
    id:"medaware",name:"MedAware AI",category:"Health AI · Educational prototype",
    summary:"Bilingual medication-information and prescription-entry prototype for Egyptian-market products, with source-grounded retrieval, interaction lookup, product confirmation, and OCR-assisted entry. Pharmacist validation is pending.",
    details:[
      "The primary local workspace uses React/TypeScript, FastAPI, SQLite FTS5, and NetworkX GraphRAG for medication and leaflet retrieval.",
      "The project requires user confirmation for product selection and OCR-based prescription entry; benchmark suites are team-authored or synthetic.",
      "No clinical pharmacist validation or real-patient prescription testing was verified. A separate lightweight Windows build is not feature-equivalent to the primary workspace."
    ],tags:["Arabic + English","React · FastAPI","GraphRAG · SQLite","OCR-assisted entry"],
    visuals:[
      {src:"assets/source-evidence/medaware-01-home.png",alt:"MedAware AI bilingual medication-information home screen",label:"Project screenshot · home"},
      {src:"assets/source-evidence/medaware-02-drug-search.png",alt:"MedAware medication-catalog search results and product details",label:"Project screenshot · drug search"},
      {src:"assets/source-evidence/medaware-03-interactions.png",alt:"MedAware interaction lookup showing warfarin and aspirin information",label:"Project screenshot · interaction lookup"},
      {src:"assets/source-evidence/medaware-04-grounded-chat.png",alt:"MedAware chat answer grounded in an Egyptian Drug Authority leaflet",label:"Project screenshot · grounded chat"}
    ]
  },
  {
    id:"egypt-real-estate",name:"Egypt Real Estate Marketplace",category:"Web · Documented prototype routes",
    summary:"A separate Next.js prototype is documented with properties, add-listing, and dashboard routes; workflow behavior and public deployment were not verified.",
    details:["The inventory refers to a separate Next.js/React project and names properties, add-listing, and dashboard routes; its source files were not included.","Firebase and Google Maps packages appear in the related audit, but use of either service was not verified.","A Paymob webhook route is documented as a stub. No verified public demo or project URL was supplied."],tags:["Next.js · React","Routes documented","Integrations unverified","No public demo verified"],visuals:[]
  },
  {
    id:"quran",name:"Quran Recitation & AI Reflection · Concept",category:"App concept · implementation not audited",
    summary:"Concept entry for Quran reading, recitation, and AI reflection. The supplied inventory has no project source or report, so features, APIs, and platform support remain unverified.",
    details:["No project-specific source files or audit report for this entry were included in the supplied inventory.","AlQuran Cloud, Gemini, synchronized audio, notes, Capacitor/Android packaging, and the listed technology stack were not independently verified."],tags:["Project concept","Source not in inventory"],visuals:[{src:"assets/source-evidence/app_icon.webp",alt:"Decorative Quran-themed app icon",label:"Decorative app icon · concept"}]
  },
  {
    id:"car-showroom",name:"Car Showroom · Web UI Concept",category:"Web concept · source not in inventory",
    summary:"Showroom interface concept; implementation, technology stack, carousel behavior, and motion effects were not verified in the supplied inventory.",
    details:["The inventory has no Car Showroom source, report, or screenshot; React/Vite, Radix UI, Tailwind, Framer Motion, and Embla claims remain unverified.","No project-specific repository or public demo URL was supplied. The card uses an illustrative cover, not a project screenshot."],tags:["Web concept","Source not in inventory"],visuals:[]
  },
  {
    id:"canine-ckd",name:"Canine CKD & Renal Ultrasound Models",category:"AI · Veterinary imaging",
    summary:"Separate model suite for canine CKD and renal ultrasound, integrated with PawLogic. Dataset provenance and held-out evaluation gaps remain; outputs are preliminary decision support and require licensed veterinarian review.",
    details:["The audited suite includes two GradientBoosting tabular CKD models, a ResNet50 binary ultrasound model, and an EfficientNet-B0 six-label URI-CADS classifier; training/evaluation scripts for the first three models were not found.","URI-CADS EfficientNet-B0 reported 61.83% validation Macro AP and 82.05% mean validation ROC-AUC on 301 scans. Thresholds were tuned on validation; the separate 291-scan test split was not evaluated.","Tabular CKD dataset provenance is unconfirmed. No held-out metrics were found for the tabular or ResNet50 models. No clinical validation was established; outputs require licensed veterinarian review."],tags:["Python · PyTorch","scikit-learn","Renal ultrasound","Preliminary decision support"],visuals:[]
  },
  {
    id:"dermascan",name:"DermaScan AI · Early Academic Concept",category:"Healthcare AI · Early concept",
    summary:"Academic concept and proposed system architecture for an AI-assisted skin-lesion screening workflow. The UI image is a concept mockup—not a working application.",
    details:["The supplied materials include a dark-theme upload UI mockup, project documentation, and English/Arabic architecture decks.","No runnable frontend, backend, training pipeline, or verified model evaluation was found in the audited files.","The checkpoint artifact is corrupted and its provenance is unverified. This is not a finished app or clinically validated model."],tags:["Early concept","UI mockup","System architecture","Medical imaging"],visuals:[{src:"assets/source-evidence/dermascan-concept-ui.webp",alt:"DermaScan AI draft UI concept mockup, not a working interface",label:"Concept mockup · not implemented"},{src:"assets/source-evidence/dermascan-architecture.webp",alt:"DermaScan AI proposed architecture slide",label:"Concept artifact · architecture"}]
  },
  {
    id:"pharmacy-drug-journey",name:"Glipizide vs. Repaglinide · Visualization Concept",category:"Scientific visualization · concept",
    summary:"Illustrative molecular and pharmaceutical visuals in the portfolio draft; the production workflow, source data, and drug-specific scientific claims were not verified in the supplied inventory.",
    details:["The supplied inventory contains no project source package, film manifest, or scientific review record for this entry.","Drug structures and transport/metabolism depictions should be treated as illustrative, not as verified pharmacokinetic evidence. No public project link was supplied."],tags:["Concept artwork","Scientific review not supplied"],visuals:[{src:"assets/source-evidence/scene_01_opening.webp",alt:"Illustrative opening artwork with molecular graphics",label:"Illustrative artwork · opening"},{src:"assets/source-evidence/scene_02_authentic_3d_molecules.webp",alt:"Illustrative molecular graphics showing two ball-and-stick structures",label:"Illustrative artwork · molecules"},{src:"assets/source-evidence/scene_08_liver_sinusoids_first_pass.webp",alt:"Illustrative liver and vessel scene",label:"Illustrative artwork · liver"},{src:"assets/source-evidence/scene_10_repaglinide_oatp1b1_cyp.webp",alt:"Illustrative membrane and protein scene; drug-specific mechanism not verified",label:"Illustrative artwork · membrane"}]
  },
  {
    id:"alu",name:"8-Bit ALU · Design Flowchart",category:"Digital logic · documentation artifact",
    summary:"A supplied flowchart describes an 8-bit ALU workflow and eight operation choices; executable source and companion reports were not included in the inventory.",
    details:["The visible flowchart lists ADD, SUB, AND, OR, XOR, NOT, SHL, and SHR, with result and flag outputs.","The supplied inventory did not contain C++ source/build evidence, a technical report, or a bilingual study guide; those claims remain unverified."],tags:["Digital logic","Flowchart artifact","Source not in inventory"],visuals:[{src:"assets/source-evidence/ALU_Flowchart.webp",alt:"8-bit ALU flowchart showing operation choices and result flags",label:"Flowchart · design artifact"}]
  },
  {
    id:"csharp-apps",name:"C# Windows Forms & Database Apps",category:"Archived coursework · source not in inventory",
    summary:"Archive entry for desktop/web coursework; source files were not included in the supplied inventory, so C#/.NET, database, and Razor Pages claims remain unverified.",
    details:["The portfolio draft describes Windows Forms CRUD, SQL Server LocalDB, and ASP.NET Core Razor Pages, but those details could not be independently checked against the supplied inventory.","No verified project UI screenshots or project-specific repository/demo links were supplied."],tags:["Archived coursework","Source not in inventory"],visuals:[]
  },
  {
    id:"coffee-shop",name:"Coffee Shop Static Website",category:"Archived · Front-end",
    summary:"Archive entry for an early coffee-shop website; source files and project-specific screenshots were not included in the supplied inventory.",
    details:["The claimed HTML/CSS/JavaScript structure and responsive behavior were not independently verified from the supplied inventory.","No project-specific public repository or live-demo link was verified; the card uses an illustrative cover, not a project screenshot."],tags:["Archived project","Source not in inventory"],visuals:[]
  },
  {
    id:"data-analysis",name:"Data Analysis Dashboard",category:"Data analysis · Portfolio listing",
    summary:"A dashboard is listed on the earlier portfolio, but the supplied handoff did not verify a dashboard codebase, project details, or screenshots.",
    details:[
      "The supplied project catalog records this title as an item on the earlier live portfolio.",
      "The handoff scan found no verified local codebase for a Data Analysis project.",
      "A similarly named folder contained 12 course videos, not a dashboard project. The supplied materials therefore do not verify a Power BI dashboard, dataset, KPIs, or implementation details.",
      "No project screenshot was supplied; the card uses a clearly labeled illustrative cover rather than a fabricated dashboard image."
    ],tags:["Portfolio listing","Project source not verified"],visuals:[]
  }
];

const skills = ["Python", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "NestJS", "FastAPI", "PyTorch", "Computer vision", "DICOM imaging", "PostgreSQL · SQLite", "Grad-CAM", "Flutter prototypes", "Power BI", "Git / GitHub"];
const $ = (selector, root = document) => root.querySelector(selector);
const esc = (value) => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const galleryKey = (scope, project) => `${scope}-${project.id}`;

function galleryMarkup(project, key, compact = false) {
  const visuals = project.visuals || [];
  if (!visuals.length) {
    const title = project.name.split(/[·&]/)[0].trim().toUpperCase();
    return `<div class="archive-illustration project-cover art-${(archive.indexOf(project) % 10) + 2}" role="img" aria-label="Illustrative cover for ${esc(project.name)}; not a project screenshot"><span class="illustration-orbit" aria-hidden="true"></span><span class="illustration-shape" aria-hidden="true"></span><b>${esc(title)}</b><small>PROJECT SUMMARY · NO SCREENSHOT</small></div>`;
  }
  const item = visuals[0];
  return `<div class="project-gallery ${compact ? "is-compact" : ""}" data-gallery-container="${esc(key)}" data-index="0"><img data-gallery-image src="${esc(item.src)}" alt="${esc(item.alt)}" loading="lazy"><div class="gallery-bar"><span data-gallery-label>${esc(item.label)}</span>${visuals.length > 1 ? `<div class="gallery-controls" role="group" aria-label="${esc(project.name)} image gallery"><button type="button" data-gallery-step="-1" aria-label="Previous image">←</button><span data-gallery-count>01 / ${String(visuals.length).padStart(2,"0")}</span><button type="button" data-gallery-step="1" aria-label="Next image">→</button></div>` : ""}</div></div>`;
}

function renderProject(project, index) {
  const tags = project.tags.map(tag => `<span>${esc(tag)}</span>`).join("");
  return `<article class="project-card" id="project-${esc(project.id)}"><div class="project-visual"><div class="project-media">${galleryMarkup(project,galleryKey("card",project),true)}</div></div><div class="project-copy"><div class="project-meta"><span>${String(index + 1).padStart(2,"0")} / 05</span><span>${esc(project.category)}</span></div><h3>${esc(project.name)}</h3><p>${esc(project.summary)}</p><div class="tag-list">${tags}</div><button class="project-details-trigger" type="button" data-details="featured:${esc(project.id)}">Explore project details <span aria-hidden="true">↗</span></button></div></article>`;
}

function renderArchive(project, index) {
  const tags = project.tags.map(tag => `<span>${esc(tag)}</span>`).join("");
  return `<article class="archive-card" id="project-${esc(project.id)}"><div class="archive-image">${galleryMarkup(project,galleryKey("card",project),true)}</div><p class="archive-meta">${String(index + 6).padStart(2,"0")} · ${esc(project.category)}</p><h3>${esc(project.name)}</h3><p>${esc(project.summary)}</p><div class="tag-list">${tags}</div><button class="project-details-trigger" type="button" data-details="archive:${index}">Explore project details <span aria-hidden="true">↗</span></button></article>`;
}

const projectMap = new Map([...featured, ...archive].map(project => [project.id, project]));
$("#featured-projects").innerHTML = featured.map(renderProject).join("");
$("#archive-grid").innerHTML = archive.map(renderArchive).join("");
$("#skill-list").innerHTML = skills.map(skill => `<span>${esc(skill)}</span>`).join("");

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  }), {threshold:0.12, rootMargin:"0px 0px -35px 0px"});
  document.querySelectorAll(".project-card,.archive-card").forEach((card,index) => {
    card.classList.add("scroll-reveal"); card.style.setProperty("--reveal-delay", `${(index % 3) * 75}ms`); observer.observe(card);
  });
}

document.addEventListener("click", event => {
  const step = event.target.closest("[data-gallery-step]");
  if (!step) return;
  const container = step.closest("[data-gallery-container]");
  if (!container) return;
  const match = container.dataset.galleryContainer.match(/^(card|modal)-(.+)$/);
  const project = match && projectMap.get(match[2]);
  const visuals = project?.visuals || [];
  if (visuals.length < 2) return;
  const index = (Number(container.dataset.index || 0) + Number(step.dataset.galleryStep) + visuals.length) % visuals.length;
  const visual = visuals[index];
  container.dataset.index = String(index);
  const image = $("[data-gallery-image]", container);
  image.src = visual.src; image.alt = visual.alt;
  $("[data-gallery-label]", container).textContent = visual.label;
  $("[data-gallery-count]", container).textContent = `${String(index + 1).padStart(2,"0")} / ${String(visuals.length).padStart(2,"0")}`;
});

const themeButton = $(".theme-toggle");
const themeLabel = $(".theme-label");
const themeIcon = $(".theme-icon");
let savedTheme = "dark";
try { savedTheme = localStorage.getItem("mohamed-portfolio-theme") || "dark"; } catch {}
function applyTheme(theme) {
  const light = theme === "light";
  document.documentElement.dataset.theme = light ? "light" : "dark";
  themeButton.setAttribute("aria-label", `Switch to ${light ? "dark" : "light"} theme`);
  themeButton.title = `Switch to ${light ? "dark" : "light"} theme`;
  themeLabel.textContent = light ? "Dark mode" : "Light mode";
  themeIcon.textContent = light ? "☾" : "☼";
  $("meta[name='theme-color']").content = light ? "#f5f3fc" : "#0b0c20";
}
applyTheme(savedTheme);
themeButton.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next); try { localStorage.setItem("mohamed-portfolio-theme", next); } catch {}
});

const menuButton = $(".menu-toggle");
const navigation = $(".primary-nav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navigation.classList.toggle("is-open", open);
});
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) { menuButton.setAttribute("aria-expanded","false"); menuButton.setAttribute("aria-label","Open navigation"); navigation.classList.remove("is-open"); }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") { menuButton.setAttribute("aria-expanded","false"); menuButton.setAttribute("aria-label","Open navigation"); navigation.classList.remove("is-open"); menuButton.focus(); }
});

const projectDialog = $("#project-dialog");
const dialogContent = $("#project-dialog-content");
let previousTrigger = null;
function openProjectDetails(project, trigger) {
  if (!project) return;
  previousTrigger = trigger;
  const key = galleryKey("modal", project);
  const tags = project.tags.map(tag => `<span>${esc(tag)}</span>`).join("");
  const details = project.details.map(detail => `<li>${esc(detail)}</li>`).join("");
  dialogContent.innerHTML = `<div class="detail-layout"><div class="detail-media">${galleryMarkup(project,key,false)}</div><div class="detail-copy"><p class="eyebrow">${esc(project.category)}</p><h2 id="project-dialog-title">${esc(project.name)}</h2><p class="detail-summary">${esc(project.summary)}</p><h3>Project details</h3><ul>${details}</ul><h3>Tools & focus</h3><div class="tag-list">${tags}</div></div></div>`;
  projectDialog.showModal();
}
document.addEventListener("click", event => {
  const trigger = event.target.closest("[data-details]");
  if (trigger) {
    const [kind,key] = trigger.dataset.details.split(":");
    const project = kind === "featured" ? projectMap.get(key) : archive[Number(key)];
    openProjectDetails(project, trigger);
  }
});
$(".dialog-close").addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("click", event => { if (event.target === projectDialog) projectDialog.close(); });
projectDialog.addEventListener("close", () => previousTrigger?.focus());
