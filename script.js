/* =========================================================
   YOUR PORTFOLIO ITEMS
   ---------------------------------------------------------
   Images live in the /images folder. To add more work:
   1. Drop the image into /images
   2. Add a line below with:
      image    – file path
      name     – title shown under it
      style    – small gold label on the right
      more     – true hides it until the visitor clicks "Show more"
      featured – true makes it a large card at the top of its section
      category – "signature" (white background), "paper" (handwritten
                 on paper) or "logo" (signature on a photo background).
                 Each category shows in its own section on the page.
   ========================================================= */
const works = [
  { image: "images/featured-personal-mark.jpg", name: "A personal mark with an unmistakable gesture", style: "Collection", category: "signature", featured: true },
  { image: "images/sig-01.png",   name: "Ana Rocha Pereira",       style: "Elegant",      category: "signature" },
  { image: "images/sig-02.png",   name: "Andrew Dunn",             style: "Bold",         category: "signature" },
  { image: "images/sig-03.png",   name: "Dr. Rachel Bellan",       style: "Professional", category: "signature" },
  { image: "images/sig-04.png",   name: "Corey B. Anolik, DDS",    style: "Executive",    category: "signature" },
  { image: "images/sig-05.png",   name: "Fernanda Cuevas",         style: "Flowing",      category: "signature" },
  { image: "images/sig-06.png",   name: "Benedikt Stefflinger",    style: "Classic",      category: "signature" },
  { image: "images/sig-07.png",   name: "Cameron Quin",            style: "Minimal",      category: "signature" },
  { image: "images/sig-08.png",   name: "Daniel Altbauer",         style: "Signature",    category: "signature" },
  { image: "images/sig-09.png",   name: "Dolapo Ajayi",            style: "Dynamic",      category: "signature" },
  { image: "images/sig-10.png",   name: "Danielle O'Donnell",      style: "Loops",        category: "signature" },
  { image: "images/sig-11.png",   name: "Ezri Farnum",             style: "Expressive",   category: "signature" },
  { image: "images/sig-12.png",   name: "Carter Lynch Weber, DMD", style: "Initials",     category: "signature" },
  { image: "images/sig-13.png", name: "Adel Mir", style: "", category: "signature", more: true },
  { image: "images/sig-14.png", name: "Andrina Casutt", style: "", category: "signature", more: true },
  { image: "images/sig-15.png", name: "Aun Ali Syed", style: "", category: "signature", more: true },
  { image: "images/sig-16.png", name: "Aun Ali Syed", style: "", category: "signature", more: true },
  { image: "images/sig-17.png", name: "Benjamin Guillot Moueix", style: "", category: "signature", more: true },
  { image: "images/sig-18.png", name: "Benjamin Guillot Moueix", style: "", category: "signature", more: true },
  { image: "images/sig-19.png", name: "Carter Lynch Weber, DMD", style: "", category: "signature", more: true },
  { image: "images/sig-20.png", name: "Danielle O'Donnell", style: "", category: "signature", more: true },
  { image: "images/sig-21.png", name: "Danielle O'Donnell", style: "", category: "signature", more: true },
  { image: "images/sig-22.png", name: "Edward E. Goldbeck Jr.", style: "", category: "signature", more: true },
  { image: "images/sig-23.png", name: "Erik Aronsson", style: "", category: "signature", more: true },
  { image: "images/sig-24.png", name: "Foster", style: "", category: "signature", more: true },
  { image: "images/sig-25.png", name: "Ghaith Tiraw", style: "", category: "signature", more: true },
  { image: "images/sig-26.png", name: "Goldbeck Technology LLC", style: "", category: "signature", more: true },
  { image: "images/sig-27.png", name: "Ivan Voloshyn Jr.", style: "", category: "signature", more: true },
  { image: "images/sig-28.png", name: "Ivan Voloshyn Jr.", style: "", category: "signature", more: true },
  { image: "images/sig-29.png", name: "Joseph Wilt", style: "", category: "signature", more: true },
  { image: "images/sig-30.png", name: "Lars Heitmann", style: "", category: "signature", more: true },
  { image: "images/sig-31.png", name: "Laurent Maison", style: "", category: "signature", more: true },
  { image: "images/sig-32.png", name: "Lee Gareth Scales", style: "", category: "signature", more: true },
  { image: "images/sig-33.png", name: "Lee Gareth Scales", style: "", category: "signature", more: true },
  { image: "images/sig-34.png", name: "Lisa-Maria Ortega", style: "", category: "signature", more: true },
  { image: "images/sig-35.png", name: "Lisa-Maria Ortega", style: "", category: "signature", more: true },
  { image: "images/sig-36.png", name: "Mahesh Upadhyay", style: "", category: "signature", more: true },
  { image: "images/sig-37.png", name: "Mario Schubert", style: "", category: "signature", more: true },
  { image: "images/sig-38.png", name: "Matt Herbert", style: "", category: "signature", more: true },
  { image: "images/sig-39.png", name: "Matt Herbert", style: "", category: "signature", more: true },
  { image: "images/sig-40.png", name: "Matthew J. Hill", style: "", category: "signature", more: true },
  { image: "images/sig-41.png", name: "Melissa R. Jobe", style: "", category: "signature", more: true },
  { image: "images/sig-42.png", name: "Michael Oak", style: "", category: "signature", more: true },
  { image: "images/sig-43.png", name: "Michael Oak", style: "", category: "signature", more: true },
  { image: "images/sig-44.png", name: "N. Zeltner", style: "", category: "signature", more: true },
  { image: "images/sig-45.png", name: "Patrick McMahon", style: "", category: "signature", more: true },
  { image: "images/sig-46.png", name: "Patrick McMahon", style: "", category: "signature", more: true },
  { image: "images/sig-47.png", name: "Philipp Seiler", style: "", category: "signature", more: true },
  { image: "images/sig-48.png", name: "Pratik Rajput", style: "", category: "signature", more: true },
  { image: "images/sig-49.png", name: "Priscilla Bedzow", style: "", category: "signature", more: true },
  { image: "images/sig-50.png", name: "Rens Hoefs", style: "", category: "signature", more: true },
  { image: "images/sig-51.png", name: "Rhythm Shahriar", style: "", category: "signature", more: true },
  { image: "images/sig-52.png", name: "Sean Parsa", style: "", category: "signature", more: true },
  { image: "images/sig-53.png", name: "Sultan", style: "", category: "signature", more: true },
  { image: "images/sig-54.png", name: "T.J. Delgado", style: "", category: "signature", more: true },
  { image: "images/sig-55.png", name: "Tim Mentuis", style: "", category: "signature", more: true },
  { image: "images/sig-56.png", name: "Torben Reeve", style: "", category: "signature", more: true },
  { image: "images/sig-57.png", name: "Xavier Ortiz I", style: "", category: "signature", more: true },
  { image: "images/sig-58.png", name: "Xinran Chen", style: "", category: "signature", more: true },
  { image: "images/sig-59.png", name: "Yousef Abuzaid", style: "", category: "signature", more: true },
  { image: "images/sig-60.png", name: "Yousef Abuzaid", style: "", category: "signature", more: true },
  { image: "images/sig-61.png", name: "Zucchetto Daniel Giuseppe", style: "", category: "signature", more: true },
  { image: "images/paper-01.jpg", name: "5 concepts per client, drawn on paper", style: "On paper", category: "paper" },
  { image: "images/paper-02.jpg", name: "Real pen, real paper, every time", style: "On paper", category: "paper" },
  { image: "images/logo-sultan.jpg", name: "Sultan",                  style: "Signature design", category: "logo", featured: true },
  { image: "images/logo-luxury.jpg", name: "Luxury signature design",  style: "Brand mockup",     category: "logo", featured: true },
  { image: "images/logo-01.jpg",  name: "Ruben Guerrero III",      style: "Mockup", category: "logo" },
  { image: "images/logo-02.jpg",  name: "Rosenberg",               style: "Mockup", category: "logo" },
  { image: "images/logo-03.jpg",  name: "Tudor Evanoff",           style: "Mockup", category: "logo" },
  { image: "images/logo-04.jpg",  name: "Cecile Zust",             style: "Mockup", category: "logo" },
];

/* ---------- build galleries (one per category) ---------- */
works.forEach((w) => {
  const target = document.getElementById(`gallery-${w.category}`);
  if (!target) return;
  const card = document.createElement("div");
  card.className = `card reveal cat-${w.category}${w.featured ? " featured" : ""}${w.more ? " more-item" : ""}`;
  card.innerHTML = `
    <div class="card-media"><img src="${w.image}" alt="${w.name} - handwritten signature by M. Haris" loading="lazy" /></div>
    <div class="card-info"><h4>${w.name}</h4><span>${w.style}</span></div>`;
  card.addEventListener("click", () => openLightbox(`<img src="${w.image}" alt="${w.name}" />`));
  target.appendChild(card);
});

/* ---------- show more signatures ---------- */
const moreBtn = document.getElementById("show-more");
if (moreBtn) {
  const hidden = document.querySelectorAll("#gallery-signature .more-item");
  moreBtn.textContent = `Show more signatures (${hidden.length})`;
  if (!hidden.length) moreBtn.style.display = "none";
  moreBtn.addEventListener("click", () => {
    const open = moreBtn.classList.toggle("open");
    hidden.forEach((c) => { c.classList.toggle("shown", open); if (open) c.classList.add("visible"); });
    moreBtn.textContent = open ? "Show less" : `Show more signatures (${hidden.length})`;
    if (!open) document.getElementById("gallery-signature").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/* ---------- lightbox ---------- */
const lightbox = document.getElementById("lightbox");
const lightboxBody = document.getElementById("lightbox-body");
function openLightbox(html) {
  lightboxBody.innerHTML = html;
  lightbox.classList.add("open");
}
function closeLightbox() { lightbox.classList.remove("open"); }
lightbox.addEventListener("click", (e) => { if (e.target === lightbox || e.target.classList.contains("lightbox-close")) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

/* ---------- mobile menu ---------- */
const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => links.classList.toggle("open"));
links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

/* ---------- scroll reveal ---------- */
document.querySelectorAll(".section h2, .steps li, .package, details").forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();


/* ================= CHRISTMAS SALE ================= */
// Sale ends 31 Dec 2026, 11:59 PM Pakistan time. After that the page
// automatically hides sale prices and shows the regular prices.
const SALE_END = new Date("2026-12-31T23:59:59+05:00");
const cd = document.getElementById("countdown");
function tick() {
  const ms = SALE_END - new Date();
  if (ms <= 0) { document.body.classList.add("sale-over"); return false; }
  const d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24,
        m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
  if (cd) cd.textContent = `Ends in ${d}d ${String(h).padStart(2,"0")}h ${String(m).padStart(2,"0")}m ${String(s).padStart(2,"0")}s`;
  return true;
}
if (tick()) { const t = setInterval(() => { if (!tick()) clearInterval(t); }, 1000); }

/* snowfall on the home (hero) section */
(() => {
  const box = document.getElementById("snow");
  if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const hero = box.parentElement;
  const colors = ["#C49A55", "#A9BBA8", "#B3262E", "#173E32", "#d9c08f"];
  const shapes = ["❄", "❅", "❆", "•"];
  const count = innerWidth < 600 ? 30 : 70;
  const setH = () => box.style.setProperty("--h", hero.offsetHeight + 60 + "px");
  setH(); addEventListener("resize", setH);
  for (let i = 0; i < count; i++) {
    const f = document.createElement("span");
    f.className = "flake";
    const dot = Math.random() < 0.35;
    f.textContent = dot ? "•" : shapes[Math.floor(Math.random() * 3)];
    const size = dot ? 8 + Math.random() * 8 : 18 + Math.random() * 22;
    const fall = 9 + Math.random() * 12;
    f.style.cssText = `left:${Math.random() * 100}%;font-size:${size}px;color:${colors[Math.floor(Math.random() * colors.length)]};` +
      `opacity:${0.6 + Math.random() * 0.35};animation-duration:${fall}s,${2 + Math.random() * 3}s;animation-delay:-${Math.random() * fall}s,-${Math.random() * 3}s;`;
    box.appendChild(f);
  }
})();
