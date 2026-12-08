

const PHONE_DISPLAY = "077950 37278";
const PHONE_TEL = "tel:+917795037278";
const WA_BASE = "https://wa.me/917795037278";
const MAPS_URL = "https://maps.app.goo.gl/GdfxRpAWAtq96m7J7?g_st=aw";

function buildWhatsAppUrl(message) {
  return `${WA_BASE}?text=${encodeURIComponent(message)}`;
}


const PRODUCTS = [
  {
    id: "raise-the-bar",
    name: "Raise the Bar Alabaster Smart (Dimmable & Remote) LED Chandelier",
    category: "Chandeliers",
    filter: "chandeliers",
    price: 52700,
    mrp: 60600,
    discount: "13% OFF",
    image: "assets/images/products/raise-the-bar.png",
    summary: "78W Smart LED · 3000K / 4000K / 6000K · Alabaster & Brass",
    specs: [
      ["Light Source", "Integrated LED (78 Watts)"],
      ["Colour Temperature", "3000K / 4000K / 6000K (Warm / Natural / Cool)"],
      ["Control & Dimming", "Dimmable with Included Remote"],
      ["Dimensions", "47\" L × 2.5\" W (Height 6\" – 41\")"],
      ["Material & Finish", "Alabaster, Brass & Matte Black"],
      ["Warranty", "12 Months Manufacturer Warranty"]
    ]
  },
  {
    id: "double-take",
    name: "Double Take (3 Colour) LED Chandelier",
    category: "Chandeliers",
    filter: "chandeliers",
    price: 30600,
    mrp: 36000,
    discount: "15% OFF",
    image: "assets/images/products/double-take.jpg",
    summary: "Dual Interlocking Rings · 3-Colour LED Mode · Living Room Statement",
    specs: [
      ["Category", "Modern LED Chandelier"],
      ["Light Modes", "3-Colour Switchable (Warm / Natural / Cool)"],
      ["Ideal Placement", "Living Room, Double-Height Foyer, Dining"],
      ["Finish", "Textured Crystal & Metallic Frame"],
      ["Showroom Availability", "HSR Layout, Bengaluru"]
    ]
  },
  {
    id: "full-bloom",
    name: "Full Bloom (3 Colour) LED Chandelier",
    category: "Chandeliers",
    filter: "chandeliers",
    price: 27900,
    mrp: 33000,
    discount: "15% OFF",
    image: "assets/images/products/full-bloom.jpg",
    summary: "Sculptural Petal Silhouette · 3-Colour LED · Warm Architectural Glow",
    specs: [
      ["Category", "Sculptural LED Chandelier"],
      ["Light Modes", "3-Colour LED (3000K / 4000K / 6000K)"],
      ["Ideal Placement", "Dining Table, Master Suite, Lounge"],
      ["Warranty", "12 Months Manufacturer Warranty"],
      ["Showroom Availability", "HSR Layout, Bengaluru"]
    ]
  },
  {
    id: "line-of-sight",
    name: "Line of Sight Smart (Dimmable & Remote) LED Chandelier",
    category: "Chandeliers",
    filter: "chandeliers",
    price: 20800,
    mrp: 24000,
    discount: "13% OFF",
    image: "assets/images/products/line-of-sight.jpg",
    summary: "Smart Remote Dimmable · Architectural Linear Suspension",
    specs: [
      ["Category", "Smart Linear Chandelier"],
      ["Control", "Dimmable & Remote Included"],
      ["Ideal Placement", "Dining Island, Studio, Conference Room"],
      ["Warranty", "12 Months Manufacturer Warranty"]
    ]
  },
  {
    id: "turning-heads",
    name: "Turning Heads 400mm (3 Colour) LED Chandelier",
    category: "Chandeliers",
    filter: "chandeliers",
    price: 20300,
    mrp: 23400,
    discount: "13% OFF",
    image: "assets/images/products/turning-heads.jpg",
    summary: "400mm Compact Ring · 3-Colour LED · Apartment & Villa Fit",
    specs: [
      ["Diameter", "400mm (Also available in 500mm at ₹25,900)"],
      ["Light Modes", "3-Colour Integrated LED"],
      ["Ideal Placement", "Bedrooms, Compact Dining, Foyer"],
      ["Showroom Availability", "HSR Layout, Bengaluru"]
    ]
  },
  {
    id: "cherished-amber-wall",
    name: "Cherished Amber LED Wall Light",
    category: "Wall Lamps",
    filter: "wall",
    price: 6400,
    mrp: 8150,
    discount: "21% OFF",
    image: "assets/images/categories/wall-lights.jpg",
    summary: "Warm Amber Glass Glow · Accent Sconce for Living & Bedside",
    specs: [
      ["Category", "Decorative LED Wall Sconce"],
      ["Signature Tone", "Warm Amber Architectural Glow"],
      ["Ideal Placement", "Bedside, Corridor Pillars, Feature Walls"],
      ["Showroom Collection", "150+ Wall Lamp Displays at HSR Store"]
    ]
  },
  {
    id: "sora-marble-wall",
    name: "Sora Marble LED Wall Light",
    category: "Wall Lamps",
    filter: "wall",
    price: 13600,
    mrp: 16000,
    discount: "15% OFF",
    image: "assets/images/categories/bedside-lights.jpg",
    summary: "Natural Stone Diffuser · Brushed Brass Detail · Ambient Sconce",
    specs: [
      ["Category", "Luxury Marble Wall Light"],
      ["Material", "Natural Marble & Brushed Metal"],
      ["Ideal Placement", "Master Bedroom, Staircase, Hospitality"],
      ["Showroom Availability", "HSR Layout, Bengaluru"]
    ]
  },
  {
    id: "full-circle-pendant",
    name: "Full Circle LED Pendant Light",
    category: "Pendant Lights",
    filter: "pendant",
    price: 9400,
    mrp: 10800,
    discount: "12% OFF",
    image: "assets/images/categories/pendant-lights.jpg",
    summary: "Minimalist Corner & Bedside Drop · Warm Architectural Suspension",
    specs: [
      ["Category", "Modern LED Pendant Light"],
      ["Ideal Placement", "Bedside Corners, Breakfast Counter, Café Bar"],
      ["Suspension", "Adjustable Drop Cable"],
      ["Showroom Availability", "HSR Layout, Bengaluru"]
    ]
  },
  {
    id: "serenity-amber-pendant",
    name: "Serenity Amber LED Pendant Light",
    category: "Pendant Lights",
    filter: "pendant",
    price: 9700,
    mrp: 11600,
    discount: "16% OFF",
    image: "assets/images/showroom/pendant-cluster.jpg",
    summary: "Hand-Finished Amber Glass · Warm Ambient Hanging Luminaire",
    specs: [
      ["Category", "Amber Glass Hanging Light"],
      ["Ideal Placement", "Dining Island, Double-Height Stairwell, Cluster"],
      ["Showroom View", "Live Display in HSR Showroom"]
    ]
  },
  {
    id: "tropica-travertine-pendant",
    name: "Tropica Travertine Long Pendant Light",
    category: "Pendant Lights",
    filter: "pendant",
    price: 7400,
    mrp: 8600,
    discount: "13% OFF",
    image: "assets/images/showroom/linear-bar.jpg",
    summary: "Natural Travertine Stone · Sculptural Linear Bedside Drop",
    specs: [
      ["Category", "Travertine Stone Pendant"],
      ["Material", "Natural Travertine & Warm LED"],
      ["Ideal Placement", "Bedside Drop, Study Desk, Powder Room"]
    ]
  },
  {
    id: "mirror-vanity-series",
    name: "Bathroom & Mirror Architectural Series",
    category: "Architectural & Mirror",
    filter: "architectural",
    price: 4300,
    mrp: 5250,
    discount: "FROM ₹4,300",
    image: "assets/images/categories/mirror-lights.jpg",
    summary: "CRI 90+ Glare-Free Vanity & Mirror Lights · Moisture-Safe Finish",
    specs: [
      ["Category", "Mirror & Vanity Illumination"],
      ["Key Benefit", "Even shadow-free facial lighting"],
      ["Consultation", "Visit HSR Showroom or WhatsApp for Custom Sizes"]
    ]
  },
  {
    id: "picture-gallery-series",
    name: "Photo, Artwork & Architectural Track Series",
    category: "Architectural & Mirror",
    filter: "architectural",
    price: 4600,
    mrp: 5900,
    discount: "FROM ₹4,600",
    image: "assets/images/categories/picture-lights.jpg",
    summary: "Focused Beam Picture Lights, Magnetic Tracks & Recessed Spots",
    specs: [
      ["Category", "Gallery, Picture & Architectural Lighting"],
      ["Applications", "Art Walls, Wardrobes, Outdoor Gate & Bollards"],
      ["Support", "Full Home & Architect BOQ Lighting Plans"]
    ]
  }
];


const EXPERTISE_CONTENT = {
  decorative: {
    headline: `Lighting begins with mood, a room transformed through <span class="big-copy-accent">warmth</span> and <span class="big-copy-accent">craft.</span>`,
    desc: "From grand multi-tier crystal chandeliers and alabaster linear suspensions to bespoke bedside pendants—every fixture in our HSR Layout showroom is curated for Indian ceiling heights and living spaces.",
    ctaText: "Explore Chandeliers",
    ctaHref: "#products",
    filter: "chandeliers"
  },
  architectural: {
    headline: `When architecture meets precision optics, light becomes <span class="big-copy-accent">pure</span> <span class="big-copy-accent">form.</span>`,
    desc: "Explore concealed magnetic tracks, deep-baffle recessed downlights, mirror vanity luminaires, picture lights, and weatherproof outdoor gate & garden bollards engineered for villas and commercial spaces.",
    ctaText: "View Architectural",
    ctaHref: "#products",
    filter: "architectural"
  },
  consultancy: {
    headline: `Walk in with your floor plan, leave with <span class="big-copy-accent">complete</span> <span class="big-copy-accent">clarity.</span>`,
    desc: "Our lighting specialists in Sector 1, HSR Layout guide homeowners, architects, and interior designers room-by-room—matching Kelvin warmth, lumen output, smart dimming, and theme styling to your budget.",
    ctaText: "WhatsApp Specialist",
    ctaHref: buildWhatsAppUrl("Hi Light & Living! I'd like to book a home lighting consultation at your HSR Layout showroom."),
    external: true
  }
};


function formatINR(num) {
  return "₹" + Number(num).toLocaleString("en-IN");
}

function renderProducts(filterKey = "all") {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const list = filterKey === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.filter === filterKey);

  grid.innerHTML = list
    .map(
      (p, idx) => `
      <article class="product-card card-unfold is-in" style="transition-delay: ${Math.min(idx * 45, 280)}ms">
        <div class="product-card__media">
          <img class="product-card__img" src="${p.image}" alt="${p.name}" loading="lazy" />
          <span class="product-card__badge">${p.discount}</span>
        </div>
        <div class="product-card__body">
          <div>
            <div class="product-card__cat">${p.category}</div>
            <h3 class="product-card__title">${p.name}</h3>
            <p class="product-card__specs">${p.summary}</p>
          </div>
          <div>
            <div class="product-card__pricing">
              <span class="product-card__price">${formatINR(p.price)}</span>
              <span class="product-card__mrp">${formatINR(p.mrp)}</span>
            </div>
            <div class="product-card__actions">
              <button class="btn-spec" type="button" data-spec-id="${p.id}">Quick Specs</button>
              <a class="btn-wa-mini" href="${buildWhatsAppUrl(
                `Hi Light & Living! I'm interested in "${p.name}" (listed at ${formatINR(p.price)}). Is it available at your HSR Layout showroom?`
              )}" target="_blank" rel="noopener noreferrer">
                <span>WhatsApp</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll("[data-spec-id]").forEach((btn) => {
    btn.addEventListener("click", () => openSpecModal(btn.dataset.specId));
  });
}

function openSpecModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const modal = document.getElementById("spec-modal");
  if (!product || !modal) return;

  document.getElementById("modal-img").src = product.image;
  document.getElementById("modal-img").alt = product.name;
  document.getElementById("modal-cat").textContent = product.category;
  document.getElementById("modal-title").textContent = product.name;
  document.getElementById("modal-price").textContent = formatINR(product.price);
  document.getElementById("modal-mrp").textContent = formatINR(product.mrp);
  document.getElementById("modal-discount").textContent = product.discount;

  document.getElementById("modal-specs").innerHTML = product.specs
    .map(([k, v]) => `<div class="spec-row"><span>${k}</span><span>${v}</span></div>`)
    .join("");

  const waBtn = document.getElementById("modal-wa-btn");
  waBtn.href = buildWhatsAppUrl(
    `Hi Light & Living! Please share details & showroom availability for "${product.name}" (${formatINR(product.price)}).`
  );

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
}

function closeSpecModal() {
  const modal = document.getElementById("spec-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
}


document.addEventListener("DOMContentLoaded", () => {
  // 5A. Site Opener Preloader
  const opener = document.getElementById("site-opener");
  const skipBtn = document.getElementById("opener-skip");
  const heroReveals = document.querySelectorAll(".hero .line-reveal");

  function finishOpener() {
    if (!opener || opener.classList.contains("is-done")) return;
    opener.classList.add("is-done");
    document.body.classList.remove("is-locked");
    setTimeout(() => {
      heroReveals.forEach((el, idx) => {
        setTimeout(() => el.classList.add("is-in"), idx * 140);
      });
    }, 240);
  }

  document.body.classList.add("is-locked");
  const openerTimer = setTimeout(finishOpener, 1950);
  if (skipBtn) {
    skipBtn.addEventListener("click", () => {
      clearTimeout(openerTimer);
      finishOpener();
    });
  }

  // 5B. Hero Ambient Slideshow
  const slides = document.querySelectorAll(".hero__slide");
  let slideIndex = 0;
  if (slides.length > 1) {
    setInterval(() => {
      slides[slideIndex].classList.remove("is-active");
      slideIndex = (slideIndex + 1) % slides.length;
      slides[slideIndex].classList.add("is-active");
    }, 5200);
  }

  // 5C. Smart Header Hide-on-Scroll + Floating Contact Dock
  const header = document.getElementById("page-top-header");
  const dock = document.getElementById("floating-dock");
  let lastY = window.scrollY;

  window.addEventListener(
    "scroll",
    () => {
      const currentY = window.scrollY;
      if (header) {
        if (currentY > 160 && currentY > lastY) {
          header.classList.add("is-hidden");
        } else {
          header.classList.remove("is-hidden");
        }
      }
      if (dock) {
        dock.classList.toggle("is-visible", currentY > window.innerHeight * 0.55);
      }
      lastY = currentY;
    },
    { passive: true }
  );

  // 5D. Fullscreen Clip-Path Navigation Menu
  const menuOverlay = document.getElementById("page-menu");
  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");

  function toggleMenu(open) {
    if (!menuOverlay) return;
    menuOverlay.classList.toggle("is-open", open);
    menuOverlay.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("is-locked", open);
  }

  if (menuToggle) menuToggle.addEventListener("click", () => toggleMenu(true));
  if (menuClose) menuClose.addEventListener("click", () => toggleMenu(false));

  document.querySelectorAll("[data-menu-link]").forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleMenu(false);
      closeSpecModal();
    }
  });

  // 5E. Expertise Interactive Tabs
  const tabBtns = document.querySelectorAll(".expertise-tab");
  const expHeadline = document.getElementById("expertise-headline");
  const expDesc = document.getElementById("expertise-desc");
  const expCta = document.getElementById("expertise-cta");
  const expCtaLabel = document.getElementById("expertise-cta-label");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.tab;
      const data = EXPERTISE_CONTENT[key];
      if (!data) return;

      tabBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      if (expHeadline) {
        expHeadline.style.opacity = "0";
        expHeadline.style.transform = "translateY(10px)";
        setTimeout(() => {
          expHeadline.innerHTML = data.headline;
          expDesc.textContent = data.desc;
          expCtaLabel.textContent = data.ctaText;
          expCta.href = data.ctaHref;
          if (data.external) {
            expCta.setAttribute("target", "_blank");
            expCta.setAttribute("rel", "noopener noreferrer");
          } else {
            expCta.removeAttribute("target");
            expCta.removeAttribute("rel");
          }
          expCta.dataset.applyFilter = data.filter || "";
          expHeadline.style.transition = "opacity 0.45s ease, transform 0.55s cubic-bezier(0.22,1,0.36,1)";
          expHeadline.style.opacity = "1";
          expHeadline.style.transform = "translateY(0)";
        }, 160);
      }
    });
  });

  if (expCta) {
    expCta.addEventListener("click", () => {
      const filter = expCta.dataset.applyFilter;
      if (filter) {
        activateFilter(filter);
      }
    });
  }

  // 5F. Product Catalog Filter Pills
  function activateFilter(filterKey) {
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.filter === filterKey);
    });
    renderProducts(filterKey);
  }

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => activateFilter(pill.dataset.filter));
  });

  renderProducts("all");

  // Modal Close Events
  const modalCloseBtn = document.getElementById("modal-close");
  const specModal = document.getElementById("spec-modal");
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeSpecModal);
  if (specModal) {
    specModal.addEventListener("click", (e) => {
      if (e.target === specModal) closeSpecModal();
    });
  }

  // 5G. Scroll-Driven Intersection Reveals
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".scroll-reveal, .card-unfold").forEach((el) => {
    revealObserver.observe(el);
  });

  // 5H. Footer Pointer Showroom Photo Trail (yoointerior signature interaction)
  const footer = document.getElementById("site-footer");
  const trailLayer = document.getElementById("footer-trail-layer");
  const trailPhotos = [
    "assets/images/showroom/main-floor.jpg",
    "assets/images/showroom/mesh-chandelier.jpg",
    "assets/images/showroom/ring-chandelier.jpg",
    "assets/images/showroom/pendant-cluster.jpg",
    "assets/images/showroom/linear-bar.jpg",
    "assets/images/showroom/overlapping-rings.jpg",
    "assets/images/showroom/exterior.jpg"
  ];

  let lastTrailX = 0;
  let lastTrailY = 0;
  let trailIdx = 0;

  if (footer && trailLayer && window.matchMedia("(pointer: fine)").matches) {
    footer.addEventListener("mousemove", (e) => {
      const rect = footer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const dist = Math.hypot(x - lastTrailX, y - lastTrailY);

      if (dist < 115) return;
      lastTrailX = x;
      lastTrailY = y;

      const card = document.createElement("img");
      card.src = trailPhotos[trailIdx % trailPhotos.length];
      card.alt = "";
      card.className = "footer-trail-card";
      const rot = (Math.random() * 14 - 7).toFixed(1);
      card.style.left = `${x}px`;
      card.style.top = `${y}px`;
      card.style.transform = `translate(-50%, -50%) rotate(${rot}deg) scale(0.84)`;
      trailLayer.appendChild(card);
      trailIdx++;

      requestAnimationFrame(() => {
        card.classList.add("is-visible");
        card.style.transform = `translate(-50%, -50%) rotate(${rot}deg) scale(1)`;
      });

      setTimeout(() => {
        card.classList.add("is-fading");
        setTimeout(() => card.remove(), 500);
      }, 950);
    });
  }

  // 5I. Footer Instant WhatsApp Callback Form
  const callbackForm = document.getElementById("footer-callback-form");
  const callbackMsg = document.getElementById("callback-status");
  if (callbackForm) {
    callbackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = callbackForm.querySelector("input");
      const val = input ? input.value.trim() : "";
      if (!val) return;
      const url = buildWhatsAppUrl(
        `Hi Light & Living! Please reach out to me (${val}) regarding lighting options at your HSR Layout showroom.`
      );
      if (callbackMsg) {
        callbackMsg.textContent = "Opening WhatsApp chat with our HSR Layout lighting team…";
      }
      window.open(url, "_blank", "noopener,noreferrer");
      input.value = "";
    });
  }
});
