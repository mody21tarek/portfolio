const featured = [
  {
    id: "pawlogic", name: "PawLogic Smart Veterinary Hospital", category: "Veterinary AI · Health software",
    summary: "Bilingual veterinary-hospital platform with owner, clinician, and admin workspaces alongside AI-supported clinical workflows.",
    details: [
      "Combines bilingual English/Arabic pages with Arabic right-to-left support and a three-step appointment-booking flow.",
      "Provides separate Pet Owner, Vet Clinical Desk, and Admin Dashboard workspaces; the owner portal includes medical history and an Egypt vaccination registry.",
      "Includes a hybrid emergency-triage chat powered by the Gemini API.",
      "Its FastAPI AI microservice connects renal-ultrasound inference, tabular canine-CKD models, Grad-CAM explainability, and BSAVA smart-pharmacy recommendations.",
      "The documented stack includes a TypeScript full-stack app and Python AI service."
    ], tags: ["English + Arabic RTL", "React · TypeScript", "FastAPI · PyTorch", "Clinical AI"],
    visuals: [
      {src:"assets/source-evidence/01_pawlogic_home.webp",alt:"PawLogic home page",label:"Product screenshot · home"},
      {src:"assets/source-evidence/02_pawlogic_vet_clinical_desk.webp",alt:"PawLogic veterinarian clinical desk",label:"Product screenshot · clinical desk"},
      {src:"assets/source-evidence/03_pawlogic_ai_ckd_assessment.webp",alt:"PawLogic AI canine kidney assessment workflow",label:"Product screenshot · AI assessment"}
    ]
  },
  {
    id: "trainify", name: "FitPro Coach · Trainify", category: "SaaS · Fitness technology",
    summary: "Multi-tenant coaching software for fitness coaches and training brands to manage clients, plans, progress, and communication across web and mobile.",
    details: [
      "The product includes a NestJS backend API, Next.js web application, and Flutter mobile client with offline synchronization.",
      "Documented backend modules cover authentication, tenants, subscriptions, workouts, nutrition, check-ins, goals, chat, notifications, and templates.",
      "Real-time communication uses Socket.IO; Redis supports caching and pub/sub.",
      "The web dashboard includes Chart.js analytics, language context, and theme switching; the mobile app uses Hive for local offline persistence.",
      "The source uses the names FitPro Coach and Trainify across related iterations."
    ], tags: ["NestJS · TypeScript", "Next.js", "Flutter · offline sync", "Fitness SaaS"],
    visuals: [
      {src:"assets/source-evidence/01_trainify_home.webp",alt:"Trainify product homepage",label:"Product screenshot · overview"},
      {src:"assets/source-evidence/02_trainify_features.webp",alt:"Trainify coaching features",label:"Product screenshot · coaching features"},
      {src:"assets/source-evidence/03_trainify_workflow.webp",alt:"Trainify coach and trainee workflow",label:"Product screenshot · workflow"}
    ]
  },
  {
    id: "darak", name: "Darak Real Estate Platform", category: "Real estate · Full-stack web",
    summary: "Real-estate platform with a public property catalog and role-based workspace for listings, media, brochures, and sales leads.",
    details: [
      "The public catalog covers residential and commercial properties, houses, land, offices, and under-construction listings, with property detail and consultation pages.",
      "Admin and sales workspaces document super-admin and sales roles, listing lifecycle statuses, and draft, published, or hidden visibility.",
      "Media management includes Cloudinary image uploads and categorized PDF brochures such as project brochures, floor plans, and price lists.",
      "The project also documents lead assignment, notifications, SEO fields, Google Sheets lead synchronization, and automated tests.",
      "The source describes related implementation iterations, including a TanStack Start frontend."
    ], tags: ["React · TypeScript", "PostgreSQL · Prisma", "Cloudinary", "Property platform"],
    visuals: [
      {src:"assets/source-evidence/01_darak_home.webp",alt:"Darak real-estate home page",label:"Product screenshot · home"},
      {src:"assets/source-evidence/02_darak_residential_catalog.webp",alt:"Darak residential property catalog",label:"Product screenshot · catalog"},
      {src:"assets/source-evidence/03_darak_consultations.webp",alt:"Darak consultations and information page",label:"Product screenshot · consultations"}
    ]
  },
  {
    id: "retinaguard", name: "RetinaGuard AI", category: "Healthcare AI · Medical imaging",
    summary: "Multi-platform diabetic-retinopathy screening workflow for fundus images, with deep-learning classification and Grad-CAM explainability.",
    details: [
      "The documented model uses PyTorch and EfficientNet-B3 for diabetic-retinopathy image classification, with Grad-CAM comparison visualizations.",
      "A Flutter mobile screening client supports image selection, localization, and inference requests.",
      "The supplied project files also document an Expo/React Native application and a React/TypeScript/Vite clinical web frontend.",
      "The project includes mobile and web components around the image-screening workflow."
    ], tags: ["PyTorch · EfficientNet-B3", "Grad-CAM", "Flutter", "Web + mobile"],
    visuals: [
      {src:"assets/source-evidence/01_retinaguard_landing.webp",alt:"RetinaGuard AI landing page",label:"Product screenshot · overview"},
      {src:"assets/source-evidence/02_retinaguard_analyze.webp",alt:"RetinaGuard AI image analysis screen",label:"Product screenshot · image analysis"},
      {src:"assets/source-evidence/03_retinaguard_dashboard.webp",alt:"RetinaGuard AI dashboard",label:"Product screenshot · dashboard"}
    ]
  },
  {
    id: "hyperion", name: "Hyperion Radiology AI", category: "Medical software · Imaging workflow",
    summary: "Windows desktop imaging workstation for viewing DICOM and common image formats, with AI-assisted draft-report workflows.",
    details: [
      "A native Windows application built with Electron wraps a local Express server.",
      "The viewer parses DICOM and also supports PNG, JPG, TIFF, WebP, and BMP inputs.",
      "A PACS status panel and diagnostic workspace are presented in a dark clinical interface.",
      "Case history is stored locally; the supplied documentation says patient records are not cached in a cloud database.",
      "AI-assisted reports are drafts and include an explicit clinical-verification disclaimer."
    ], tags: ["Electron · Node.js", "DICOM", "Windows desktop", "Radiology workflow"],
    visuals: [
      {src:"assets/source-evidence/01_hyperion_workspace.webp",alt:"Hyperion radiology diagnostic workspace",label:"Product screenshot · workspace"},
      {src:"assets/source-evidence/02_hyperion_pacs_viewer_demo_xray.webp",alt:"Hyperion viewer using a public-domain chest X-ray sample",label:"Product screenshot · viewer demo"}
    ]
  }
];

const archive = [
  {
    id:"medaware",name:"MedAware AI",category:"Health AI · Medication information",
    summary:"Bilingual educational medication lookup, drug-interaction checking, and handwritten-prescription reading for Egyptian-market medicines.",
    details:[
      "Medication lookup covers Egyptian-market medicines, active ingredients, drug–drug interactions, and FDA reference titles.",
      "Handwritten prescription images are read using two OCR passes through the Gemini API. A medicine is marked as matched only when both passes agree; discrepancies are flagged for manual review.",
      "The supplied project documentation says prescription images are not saved locally and the Gemini API key is kept in memory rather than written to disk or logged.",
      "The documented workflows are medication-information and prescription-reading support; the source does not describe them as clinical advice."
    ],tags:["Arabic + English","Medication lookup","Interaction checking","Prescription reader"],
    visuals:[]
  },
  {
    id:"egypt-real-estate",name:"Egypt Real Estate Marketplace",category:"Web · Egyptian property listings",
    summary:"Marketplace for browsing property listings for sale or rent, viewing locations, submitting listings, and managing them through a dashboard.",
    details:[
      "Listings display prices in Egyptian pounds, sale-or-rent status, location details, and property photos.",
      "The documented Next.js app includes property browsing, listing creation, user-dashboard, and API sections.",
      "Firebase supports application data and services; Google Maps provides geographic visualization.",
      "The supplied source documents no verified UI screenshots or public demo for this project."
    ],tags:["Next.js · React","Firebase","Google Maps","Marketplace"],visuals:[]
  },
  {
    id:"quran",name:"Quran Recitation & AI Reflection App",category:"Web + Android · Arabic reading",
    summary:"Arabic Quran reader and audio-recitation app with AI-assisted tafsir and reflection tools, personal notes, and daily devotional features.",
    details:[
      "Includes a Surah directory and reader powered by the AlQuran Cloud API, with last-read position tracking.",
      "Multi-reciter audio playback supports ayah-level synchronization; Mishary Rashid Alafasy is the default reciter.",
      "A server-side Gemini API integration supports AI tafsir, reflection, and verse contemplation.",
      "The source also lists favorites, a personal notes archive, a devotional hub, prayer times, and web/Android packaging with Capacitor."
    ],tags:["React · TypeScript","Gemini API","Capacitor","Web + Android"],
    visuals:[{src:"assets/source-evidence/app_icon.webp",alt:"Quran Recitation and AI Reflection project app icon",label:"Supplied project asset · app icon"}]
  },
  {
    id:"car-showroom",name:"Car Showroom Web Application",category:"Web · Interactive product UI",
    summary:"Responsive digital car-showroom concept with a vehicle catalog, interactive carousel, and motion transitions.",
    details:[
      "The project is documented as a modern digital showroom interface for presenting a vehicle catalog.",
      "The responsive UI uses React components, Radix UI primitives, and Tailwind CSS.",
      "Framer Motion provides transitions and Embla Carousel supports carousels; the source also lists routing and form libraries.",
      "No verified project screenshot was included in the supplied materials; the card artwork is labeled as illustrative."
    ],tags:["React · Vite","Tailwind CSS","Framer Motion","Embla Carousel"],visuals:[]
  },
  {
    id:"canine-ckd",name:"Canine CKD & Renal Ultrasound Models",category:"AI · Veterinary imaging",
    summary:"Machine-learning models for canine chronic-kidney-disease detection and staging, plus renal-ultrasound abnormality classification.",
    details:[
      "The suite includes binary CKD detection and a tabular scikit-learn model for multiclass staging.",
      "A multi-label renal-ultrasound CNN classifies six documented abnormality labels: cyst, pyramid, hydronephrosis, others, bad_diff, and hyperecogenic.",
      "The source describes class-imbalance weighting and per-class tuned decision thresholds. It reports validation F1 values ranging from 0.337 for “others” to 0.780 for hydronephrosis.",
      "Grad-CAM explainability is integrated into the PawLogic AI microservice. The supplied image is a model-explainability artifact, not a product screenshot."
    ],tags:["Python · PyTorch","scikit-learn","Renal ultrasound","Grad-CAM"],
    visuals:[{src:"assets/source-evidence/09_AI_GradCAM_and_6Signs.webp",alt:"Canine renal-ultrasound model Grad-CAM and six-class artifact",label:"Source artifact · Grad-CAM and class examples"}]
  },
  {
    id:"dermascan",name:"DermaScan AI · Skin Cancer Detection Concept",category:"Healthcare AI · Early concept",
    summary:"Early concept and system architecture for a deep-learning skin-lesion screening workflow.",
    details:[
      "The supplied handoff describes a concept and system architecture intended to explore early screening of skin lesions.",
      "The planned structure separates backend/app, frontend, model/checkpoints, data/raw, data/processed, and storage areas.",
      "English and Arabic technical presentation decks document the proposed deep-learning system design.",
      "The local backend, frontend, and model folders were empty scaffolding; the supplied source does not establish a runnable app or trained model. No app screenshot was supplied."
    ],tags:["Concept","System architecture","Deep learning","Computer vision"],visuals:[]
  },
  {
    id:"pharmacy-drug-journey",name:"Glipizide vs. Repaglinide · Molecular Journey",category:"Bioinformatics · Scientific visualization",
    summary:"Python-based molecular-visualization and educational-film pipeline comparing the pharmacokinetic journeys of Glipizide and Repaglinide.",
    details:[
      "The pipeline retrieves PubChem 2D/3D structures and conformers and renders CPK ball-and-stick molecular visuals.",
      "The documented production is an 18-scene, three-minute Full HD film tracing tablet disintegration, absorption, hepatic metabolism, and excretion.",
      "The source package includes 18 composited 1920×1080 keyframes, a shot list, visual style guide, and scientific review log grounded in PubChem, FDA, and NCBI references.",
      "It also includes a synchronized Arabic voice-over script, SRT subtitles, English scientific HUD overlays, and Python production scripts."
    ],tags:["Python","PubChem","Molecular visualization","Scientific film"],
    visuals:[
      {src:"assets/source-evidence/scene_01_opening.webp",alt:"Opening scene from the Glipizide and Repaglinide educational film",label:"Film frame · opening"},
      {src:"assets/source-evidence/scene_02_authentic_3d_molecules.webp",alt:"Molecular visualization scene from the educational film",label:"Film frame · 3D molecules"},
      {src:"assets/source-evidence/scene_08_liver_sinusoids_first_pass.webp",alt:"Liver-sinusoid first-pass scene from the educational film",label:"Film frame · hepatic metabolism"},
      {src:"assets/source-evidence/scene_10_repaglinide_oatp1b1_cyp.webp",alt:"Repaglinide transport and metabolism scene from the educational film",label:"Film frame · Repaglinide"}
    ]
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
  },
  {
    id:"alu",name:"8-Bit ALU Simulator",category:"Computer science · C++17",
    summary:"Standalone C++17 simulator for low-level 8-bit arithmetic and bitwise logic operations, with a report, bilingual study guide, and flowchart.",
    details:[
      "Implemented as a zero-dependency, single-file C++17 program for coursework and educational demonstration.",
      "The supplied source states that it compiles with -Wall -Wextra -pedantic -O2.",
      "The project package includes a four-page technical report, Arabic/English study guide, and system flowchart.",
      "The card image is the supplied flowchart artifact, not an application screenshot."
    ],tags:["C++17","Digital logic","Flowchart","Technical report"],
    visuals:[{src:"assets/source-evidence/ALU_Flowchart.webp",alt:"8-bit ALU simulator source flowchart",label:"Source artifact · system flowchart"}]
  },
  {
    id:"csharp-apps",name:"C# Windows Forms & Database Apps",category:"Archived coursework · C#/.NET",
    summary:"Archived desktop and web coursework exploring Windows Forms interfaces, database operations, and ASP.NET Core Razor Pages.",
    details:[
      "The documented Hospital Patient Records Windows Forms app supports insert, new, update, and delete operations for patient fields.",
      "The coursework also includes a Windows Forms calculator and a FLASH POINT app backed by a local SQL Server .mdf database.",
      "An ASP.NET Core Razor Pages exercise includes Index, About, Contact, and Privacy pages.",
      "The source describes foundational practice in CRUD operations, desktop GUI design, local SQL Server integration, and Razor Pages. No verified UI screenshots were supplied."
    ],tags:["C# · .NET","Windows Forms","SQL Server LocalDB","ASP.NET Core"],visuals:[]
  },
  {
    id:"coffee-shop",name:"Coffee Shop Static Website",category:"Archived · Front-end",
    summary:"Early static coffee-shop website exploring responsive front-end layout, styling, and small-business storefront assets.",
    details:[
      "The source describes a static project organized into index.html, CSS, JavaScript, images, and favicon assets.",
      "Its documented scope is practice with responsive front-end layout, styling, and static asset organization.",
      "The handoff identifies this as an archived early web project and includes no verified UI screenshot, public repository, or live demo."
    ],tags:["HTML5","CSS3","JavaScript","Static site"],visuals:[]
  }
];

const skills = ["Python", "JavaScript", "React", "Node.js", "FastAPI", "Electron.js", "Healthcare AI", "Bioinformatics", "Deep Learning", "Computer Vision", "Medical Imaging", "DICOM / PACS", "Power BI", "Power Query", "SQL", "Git / GitHub"];
const $ = (selector, root = document) => root.querySelector(selector);
const esc = (s) => String(s).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const galleryKey = (scope, project) => `${scope}-${project.id}`;

function galleryMarkup(project, key, compact = false) {
  const visuals = project.visuals || [];
  if (!visuals.length) {
    const title = project.id === "data-analysis" ? "SOURCE DETAILS NOT VERIFIED" : (project.name.split(/[·&]/)[0].trim().toUpperCase());
    const label = project.id === "data-analysis" ? "NO SOURCE SCREENSHOTS PROVIDED" : project.id === "medaware" ? "TEXT-ONLY ABSTRACT COVER · NO PROJECT IMAGE" : "ILLUSTRATIVE COVER · NOT A PROJECT SCREENSHOT";
    const ariaLabel = project.id === "medaware" ? "Text-based abstract MedAware AI cover; no project screenshot or photograph displayed" : `Illustrative cover for ${project.name}; not an app screenshot`;
    const coverClass = project.id === "medaware" ? " medaware-text-cover" : "";
    return `<div class="archive-illustration project-cover art-${(archive.indexOf(project) % 10) + 2}${coverClass}" role="img" aria-label="${esc(ariaLabel)}"><span class="illustration-orbit" aria-hidden="true"></span><span class="illustration-shape" aria-hidden="true"></span><b>${esc(title)}</b><small>${esc(label)}</small></div>`;
  }
  const item = visuals[0];
  return `<div class="project-gallery ${compact ? "is-compact" : ""}" data-gallery-container="${esc(key)}" data-index="0">
    <img data-gallery-image src="${esc(item.src)}" alt="${esc(item.alt)}" loading="lazy">
    <div class="gallery-bar"><span data-gallery-label>${esc(item.label)}</span>${visuals.length > 1 ? `<div class="gallery-controls" role="group" aria-label="${esc(project.name)} image gallery"><button type="button" data-gallery-step="-1" aria-label="Previous image">←</button><span data-gallery-count>01 / ${String(visuals.length).padStart(2,"0")}</span><button type="button" data-gallery-step="1" aria-label="Next image">→</button></div>` : ""}</div>
  </div>`;
}

function renderProject(project, index) {
  const tags = project.tags.map(tag => `<span>${esc(tag)}</span>`).join("");
  return `<article class="project-card" id="project-${esc(project.id)}">
    <div class="project-visual"><div class="project-media">${galleryMarkup(project,galleryKey("card",project),true)}</div></div>
    <div class="project-copy"><div class="project-meta"><span>${String(index + 1).padStart(2,"0")} / 05</span><span>${esc(project.category)}</span></div><h3>${esc(project.name)}</h3><p>${esc(project.summary)}</p><div class="tag-list">${tags}</div><p class="project-credit">Built independently · solo project</p><button class="project-details-trigger" type="button" data-details="featured:${esc(project.id)}">Explore full project details <span aria-hidden="true">↗</span></button></div>
  </article>`;
}

function renderArchive(project, index) {
  const tags = project.tags.map(tag => `<span>${esc(tag)}</span>`).join("");
  return `<article class="archive-card" id="project-${esc(project.id)}"><div class="archive-image">${galleryMarkup(project,galleryKey("card",project),true)}</div><p class="archive-meta">${String(index + 6).padStart(2,"0")} · ${esc(project.category)}</p><h3>${esc(project.name)}</h3><p>${esc(project.summary)}</p><div class="tag-list">${tags}</div><p class="project-credit">Built independently · solo project</p><button class="project-details-trigger" type="button" data-details="archive:${index}">Explore full project details <span aria-hidden="true">↗</span></button></article>`;
}

const allProjects = [...featured, ...archive];
const projectMap = new Map(allProjects.map(project => [project.id, project]));
$("#featured-projects").innerHTML = featured.map(renderProject).join("");
$("#archive-grid").innerHTML = archive.map(renderArchive).join("");
$("#skill-list").innerHTML = skills.map(skill => `<span>${esc(skill)}</span>`).join("");

// Progressive scroll reveals; no cards are hidden when motion is reduced or IO is unsupported.
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  document.querySelectorAll(".project-card,.archive-card").forEach((card, index) => {
    card.classList.add("scroll-reveal");
    card.style.setProperty("--reveal-delay", `${(index % 3) * 75}ms`);
    revealObserver.observe(card);
  });
}

// Project screenshot and source-artifact galleries (including the detail modal).
document.addEventListener("click", event => {
  const step = event.target.closest("[data-gallery-step]");
  if (!step) return;
  const container = step.closest("[data-gallery-container]");
  if (!container) return;
  const key = container.dataset.galleryContainer;
  const match = key.match(/^(card|modal)-(.+)$/);
  const project = match && projectMap.get(match[2]);
  if (!project) return;
  const visuals = project.visuals || [];
  if (visuals.length < 2) return;
  const index = (Number(container.dataset.index || 0) + Number(step.dataset.galleryStep) + visuals.length) % visuals.length;
  const visual = visuals[index];
  container.dataset.index = String(index);
  const image = $(`[data-gallery-image]`, container);
  image.src = visual.src;
  image.alt = visual.alt;
  $(`[data-gallery-label]`, container).textContent = visual.label;
  $(`[data-gallery-count]`, container).textContent = `${String(index + 1).padStart(2,"0")} / ${String(visuals.length).padStart(2,"0")}`;
});

// Theme preference is saved locally; the page works even when storage is unavailable.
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
  document.querySelector('meta[name="theme-color"]').content = light ? "#f5f3fc" : "#0b0c20";
}
applyTheme(savedTheme);
themeButton.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("mohamed-portfolio-theme", next); } catch {}
});

// Compact navigation for touch screens and narrow viewports.
const menuButton = $(".menu-toggle");
const navigation = $(".primary-nav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navigation.classList.toggle("is-open", open);
});
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
    menuButton.focus();
  }
});

// Accessible full detail views for every project.
const projectDialog = $("#project-dialog");
const dialogContent = $("#project-dialog-content");
let previousTrigger = null;
function openProjectDetails(project, trigger) {
  if (!project) return;
  previousTrigger = trigger;
  const key = galleryKey("modal", project);
  const tags = project.tags.map(tag => `<span>${esc(tag)}</span>`).join("");
  const details = project.details.map(detail => `<li>${esc(detail)}</li>`).join("");
  const tools = project.tags.length ? `<h3>Tools & focus</h3><div class="tag-list">${tags}</div>` : "";
  dialogContent.innerHTML = `<div class="detail-layout"><div class="detail-media">${galleryMarkup(project,key,false)}</div><div class="detail-copy"><p class="eyebrow">${esc(project.category)}</p><h2 id="project-dialog-title">${esc(project.name)}</h2><p class="detail-summary">${esc(project.summary)}</p><h3>Project details</h3><ul>${details}</ul>${tools}<p class="project-credit">Built independently · solo project</p></div></div>`;
  projectDialog.showModal();
}
document.addEventListener("click", event => {
  const step = event.target.closest("[data-gallery-step]");
  if (step) return;
  const trigger = event.target.closest("[data-details]");
  if (trigger) {
    const [kind,key] = trigger.dataset.details.split(":");
    const project = kind === "featured" ? projectMap.get(key) : archive[Number(key)];
    openProjectDetails(project,trigger);
    return;
  }
  if (event.target.closest("button,a,summary")) return;
  const card = event.target.closest(".project-card,.archive-card");
  if (card) openProjectDetails(projectMap.get(card.id.replace("project-","")),card.querySelector("[data-details]"));
});
$(".dialog-close").addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("click", event => { if (event.target === projectDialog) projectDialog.close(); });
projectDialog.addEventListener("close", () => previousTrigger?.focus());
