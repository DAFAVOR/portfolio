/* ============================================================
   Blessing Ezieh — Portfolio interactions
   ============================================================ */

const EMAIL = "blessingezieh@gmail.com";

/* ---------- project details ---------- */
const PROJECTS = {
  foodvault: {
    eyebrow: "FINTECH · BACKEND API",
    status: { label: "GITHUB REPO", cls: "repo" },
    title: "FoodVault",
    subtitle: "A savings and investment backend where money moves safely.",
    description:
      "FoodVault helps people manage their funds, save towards goals and pay securely. Users get a wallet, create savings plans and top up through Paystack or verified crypto deposits — while admins manage users, plans and food items from a dedicated dashboard.",
    approach:
      "A modular Express.js API with JWT authentication, bcrypt-hashed passwords, Helmet headers and rate limiting out of the box. Payments run through Paystack with webhook signature verification, crypto deposits are checked on-chain via ethers.js (Polygon/MATIC), and a transaction service keeps the wallet ledger consistent. Built to be documented and tested: Swagger docs from the routes, a Winston logger, and a Jest + Supertest suite covering the food, market and payment flows.",
    tags: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Paystack", "ethers.js", "Swagger", "Jest + Supertest", "Winston"],
    links: [{ label: "View source on GitHub", href: "https://github.com/DAFAVOR/food-vault", cls: "" }],
    note: "github.com/DAFAVOR/food-vault · ISC licensed",
  },

  bizpilot: {
    eyebrow: "AI PRODUCT · FULL-STACK",
    status: { label: "IN DEVELOPMENT", cls: "live" },
    title: "BizPilot",
    subtitle: "An AI copilot that helps small businesses run themselves smarter.",
    description:
      "BizPilot is my bet that small businesses shouldn't need an accountant on staff to understand their money. It's a business-management platform with an AI assistant at the centre: track sales, stock and customers, then just ask questions like \u201chow were sales this week?\u201d and get a straight answer — plus a health score for the business and nudges before small problems become big ones.",
    approach:
      "A full-stack product: a modern web front end on top of an authenticated API, with the AI layer designed to sit behind the backend so keys never touch the client. I'm building it the way I build every API — clean data models first, then endpoints, then the assistant on top. The repo is private for now while it takes shape; the first public demo will land here, so check back soon.",
    tags: ["Full-stack", "REST API", "AI integration", "Dashboards", "Small business"],
    links: [{ label: "Email me for a walkthrough", href: "mailto:" + EMAIL + "?subject=BizPilot%20walkthrough", cls: "" }],
    note: "Private build — demo link drops here when it ships.",
  },

  tailormeasure: {
    eyebrow: "UTILITY · WEB APP",
    status: { label: "LIVE ON VERCEL", cls: "live" },
    title: "TailorMeasure",
    subtitle: "A tailor's measurement book that lives in the browser.",
    description:
      "Tailors still walk around with pen and paper, copying client measurements into notebooks that get lost, smudged or handed to the wrong apprentice. TailorMeasure replaces the notebook: capture a customer's details once, switch between male and female measurement sets, drop in extra notes, and save each customer so the numbers are always one tap away.",
    approach:
      "A small, fast front-end app built with HTML, CSS and vanilla JavaScript — no framework needed, no build step, works instantly on any device a tailor owns. Data is saved in the browser so it works offline between visits, and the whole codebase fits on four files. It was made with the Golden Bizz team and is already live in production on Vercel.",
    tags: ["HTML", "CSS", "JavaScript", "Local-first", "Responsive"],
    links: [
      { label: "Open the live app", href: "https://tailormeasurement-kohl.vercel.app", cls: "" },
      { label: "View source on GitHub", href: "https://github.com/goldenbizz983/tailormeasurement", cls: "alt" },
    ],
    note: "tailormeasurement-kohl.vercel.app",
  },

  attendance: {
    eyebrow: "EDUCATION · REST API",
    status: { label: "GITHUB REPO", cls: "repo" },
    title: "Attendance API",
    subtitle: "Enrolment and attendance tracking for learning cohorts, on autopilot.",
    description:
      "Built for a training programme that needed to know who was showing up. Students enrol with their track — Backend Development, Cloud Computing, Cyber Security and more — and the API tracks attendance day by day, so admins can pull a single student's record, a whole track's record, or the programme-wide percentage in one request.",
    approach:
      "An Express.js + MongoDB service with JWT auth and role-based admin access. Attendance is its own sub-document schema, indexed for fast lookups on date and email. The interesting part is the cron job: every day at 13:59, node-cron runs through enrolled students and auto-marks anyone with no record as absent — so the data is complete even when nobody remembers to mark it. A Mongoose virtual combines first and last names for search, and a helper method computes each student's attendance percentage.",
    tags: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "node-cron", "REST"],
    links: [{ label: "View source on GitHub", href: "https://github.com/DAFAVOR/Backend-Project", cls: "" }],
    note: "github.com/DAFAVOR/Backend-Project",
  },
};

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- reveal on scroll ---------- */
const revealEls = $$(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

/* ---------- mobile nav ---------- */
const menuToggle = $("#menuToggle");
const mobileNav = $("#mobileNav");
if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    menuToggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    mobileNav.hidden = open;
  });
  $$("a", mobileNav).forEach((a) =>
    a.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    })
  );
}

/* ---------- project dialog ---------- */
const dialog = $("#projectDialog");
const closeBtn = $("#closeProject");

function openProject(key) {
  const p = PROJECTS[key];
  if (!p || !dialog) return;

  $("#modalEyebrow").innerHTML =
    `${p.eyebrow} <span class="status-chip ${p.status.cls}">${p.status.label}</span>`;
  $("#modalTitle").textContent = p.title;
  $("#modalSubtitle").textContent = p.subtitle;
  $("#modalDescription").textContent = p.description;
  $("#modalApproach").textContent = p.approach;
  $("#modalTags").innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");

  const linksWrap = $("#modalLinks");
  linksWrap.innerHTML = p.links
    .map((l) => {
      const external = l.href.startsWith("http");
      return `<a class="modal-cta ${l.cls}" href="${l.href}"${external ? ' target="_blank" rel="noopener"' : ""}>${l.label} <span aria-hidden="true">↗</span></a>`;
    })
    .join("");
  if (p.note) {
    const note = document.createElement("p");
    note.className = "modal-note";
    note.textContent = p.note;
    linksWrap.appendChild(note);
  }

  dialog.showModal();
  document.body.style.overflow = "hidden";
  $(".project-dialog-inner").scrollTop = 0;
}

function closeProjectDialog() {
  if (!dialog) return;
  dialog.close();
  document.body.style.overflow = "";
}

$$(".project-card").forEach((card) =>
  card.addEventListener("click", () => openProject(card.dataset.project))
);
if (closeBtn) closeBtn.addEventListener("click", closeProjectDialog);
if (dialog) {
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeProjectDialog();
  });
  dialog.addEventListener("close", () => {
    document.body.style.overflow = "";
  });
}

/* ---------- copy email ---------- */
const toast = $("#toast");
let toastTimer;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

const copyBtn = $("#copyEmail");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast("Email copied — talk soon ✳");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast("Email copied — talk soon ✳");
      } catch {
        showToast(EMAIL);
      }
      ta.remove();
    }
  });
}

/* ---------- current year ---------- */
$$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
