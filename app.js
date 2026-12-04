// Micro Centre UK — Satire / Parody Interactive Logic

const STORES = {
  cambridge: "Swim time: ~412 hours (bring armbands)",
  yonkers: "Swim time: ~430 hours (still cheaper than Currys)",
  tustin: "Flight + 2 Uber rides + 14-hour layover",
  slough: "Open: Never (Planning permission rejected)"
};

const OPEN_EXCUSES = [
  "NO. Planning permission was rejected by Slough Council because the RGB fans would confuse pilots landing at Heathrow.",
  "NO. The delivery lorry carrying our CPU bundles is still trapped on Roundabout 14 in Milton Keynes.",
  "NO. We tried to ship stock via Royal Mail and they left a 'Sorry We Missed You' card in the Atlantic Ocean.",
  "NO. Greggs filed an injunction after discovering our store smells slightly less like steak bakes."
];

const ICONS = {
  bundle: `
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="12" y="14" width="56" height="74" fill="#d9480f" stroke="#212529" stroke-width="2"/>
      <rect x="20" y="24" width="40" height="24" fill="#fff4e6"/>
      <text x="40" y="40" font-size="10" font-weight="bold" text-anchor="middle" fill="#d9480f">RYZEN</text>
      <rect x="74" y="20" width="74" height="68" fill="#2b2d42" stroke="#212529" stroke-width="2"/>
      <rect x="84" y="30" width="22" height="22" fill="#8d99ae" stroke="#edf2f4"/>
      <rect x="116" y="28" width="6" height="46" fill="#ffd100"/>
      <rect x="126" y="28" width="6" height="46" fill="#ffd100"/>
      <text x="111" y="78" font-size="8" font-weight="bold" text-anchor="middle" fill="#ffffff">US ONLY</text>
    </svg>`,
  gpu: `
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="14" y="24" width="132" height="52" rx="2" fill="#2b3035" stroke="#111" stroke-width="2"/>
      <circle cx="44" cy="50" r="16" fill="#181a1c" stroke="#6c757d" stroke-width="2"/>
      <circle cx="80" cy="50" r="16" fill="#181a1c" stroke="#6c757d" stroke-width="2"/>
      <circle cx="116" cy="50" r="16" fill="#181a1c" stroke="#6c757d" stroke-width="2"/>
      <circle cx="44" cy="50" r="4" fill="#adb5bd"/>
      <circle cx="80" cy="50" r="4" fill="#adb5bd"/>
      <circle cx="116" cy="50" r="4" fill="#adb5bd"/>
    </svg>`,
  usb: `
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="48" y="34" width="68" height="32" fill="#003366" stroke="#111" stroke-width="2"/>
      <rect x="26" y="40" width="22" height="20" fill="#ced4da" stroke="#111" stroke-width="2"/>
      <text x="82" y="54" font-size="10" font-weight="bold" text-anchor="middle" fill="#ffd100">USB 2.0</text>
    </svg>`,
  cooler: `
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="44" y="16" width="50" height="66" fill="#ced4da" stroke="#343a40" stroke-width="2"/>
      <line x1="44" y1="30" x2="94" y2="30" stroke="#6c757d"/>
      <line x1="44" y1="45" x2="94" y2="45" stroke="#6c757d"/>
      <line x1="44" y1="60" x2="94" y2="60" stroke="#6c757d"/>
      <rect x="96" y="20" width="18" height="58" fill="#212529"/>
    </svg>`,
  cable: `
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <path d="M 30 65 C 30 25, 130 25, 130 65" fill="none" stroke="#495057" stroke-width="6"/>
      <rect x="22" y="65" width="16" height="18" fill="#212529"/>
      <rect x="122" y="65" width="16" height="18" fill="#212529"/>
    </svg>`,
  kettle: `
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="34" y="20" width="92" height="60" fill="#212529" stroke="#000" stroke-width="2"/>
      <circle cx="72" cy="50" r="22" fill="#343a40" stroke="#6c757d" stroke-width="2"/>
      <circle cx="72" cy="50" r="6" fill="#ffd100"/>
      <rect x="102" y="28" width="16" height="44" fill="#cc1417"/>
    </svg>`
};

const PARODY_ITEMS = [
  {
    id: "bundle",
    category: "bundles",
    ribbon: "US ONLY LOL",
    icon: "bundle",
    title: "Ryzen 7 9800X3D + Motherboard + 32GB RAM Bundle",
    specs: [
      "Costs £320 in Ohio, £740 in the UK",
      "Includes complimentary American smugness",
      "Requires 1x valid US zip code"
    ],
    note: "Available exclusively in-store in 19 US states. Not available in Basingstoke.",
    price: "£320.00*",
    priceSub: "*Plus £540 return flight to Newark",
    btnText: "Add to Unrealistic Wishlist",
    reaction: "Added to your hopes and dreams. (0% chance of shipping.)"
  },
  {
    id: "gpu",
    category: "gpus",
    ribbon: "1 IN STOCK (IN OHIO)",
    icon: "gpu",
    title: "NVIDIA RTX 5090 Founders Edition",
    specs: [
      "Doubles as a central heating radiator",
      "Draws more power than a kettle + toaster",
      "Scalpers already queued outside your house"
    ],
    note: "Currently being guarded by a bloke named Kev in Milton Keynes.",
    price: "£1,999.99",
    priceSub: "Or 14 months of London rent",
    btnText: "Stare at Price & Sigh",
    reaction: "You stared at it. Your bank account sighed back."
  },
  {
    id: "usb",
    category: "misc",
    ribbon: "FREE*",
    icon: "usb",
    title: "The Legendary Free 128GB Flash Drive",
    specs: [
      "USB 2.0 speeds (transferring 1 movie takes 3 days)",
      "Costs £0.00 with coupon",
      "Requires walking through 4km of phone cases"
    ],
    note: "Americans get one of these every Tuesday. Brits get nothing.",
    price: "£0.00",
    priceSub: "Emotional cost: immeasurable",
    btnText: "Claim Imaginary Coupon",
    reaction: "Coupon printed! Please present it to the void."
  },
  {
    id: "psu",
    category: "misc",
    ribbon: "BS 1363",
    icon: "kettle",
    title: "850W PSU (With Genuine British Kettle Lead)",
    specs: [
      "3-pin plug with an actual fuse inside",
      "Safe enough to boil tea next to",
      "Does not explode when you flip the wall switch"
    ],
    note: "Our one competitive advantage over US power outlets.",
    price: "£89.99",
    priceSub: "Kettle not included",
    btnText: "Respect the 3-Pin Plug",
    reaction: "Patriotism +10. Still no Micro Center though."
  },
  {
    id: "cooler",
    category: "bundles",
    ribbon: "ACTUALLY EXISTS",
    icon: "cooler",
    title: "Thermalright Peerless Assassin 120 SE",
    specs: [
      "The only PC part that is reasonably priced in the UK",
      "Two giant lumps of aluminium",
      "Outlives the heat death of the universe"
    ],
    note: "Honestly just buy this from somewhere real, it's great.",
    price: "£29.99",
    priceSub: "No joke, this one's actually good",
    btnText: "Nod Approvingly",
    reaction: "You nodded approvingly at a heatsink."
  },
  {
    id: "cable",
    category: "misc",
    ribbon: "YELLOW STICKER",
    icon: "cable",
    title: "5-Metre DisplayPort Cable (Slightly Sticky)",
    specs: [
      "Found behind a fridge in Slough",
      "Coiled with a Tesco bag tie",
      "Supports 1080p 60Hz if you wiggle it"
    ],
    note: "Reduced to clear. No refunds. No eye contact at checkout.",
    price: "£2.50",
    priceSub: "Was £14.99 in 2014",
    btnText: "Put Back in Clearance Bin",
    reaction: "Smart choice. Your hands feel slightly sticky just reading it."
  }
];

const SIM_STEPS = {
  drive: {
    text: "You arrive at Slough Trading Estate at 6:15 AM in horizontal drizzle. There is no Micro Center—only a Screwfix, a Greggs, and three other lads in hoodies looking confused.",
    actions: [
      { label: "Ask the Greggs staff about Ryzen bundles", step: "greggs" },
      { label: "Accept reality and go home", step: "home" }
    ]
  },
  stay: {
    text: "You stay in bed, order a slightly worse CPU from a UK retailer for £95 more, and enjoy a hot cup of tea. Honestly, you won.",
    actions: [
      { label: "Play Again", step: "reset" }
    ]
  },
  greggs: {
    text: "The Greggs employee hands you a lukewarm sausage roll and says 'Best I can do is £1.25.' You eat it in your Corsa and drive home.",
    actions: [
      { label: "Play Again", step: "reset" }
    ]
  },
  home: {
    text: "You drive home along the M4, £18 poorer in petrol, with zero computer parts. Truly, the authentic UK PC building experience.",
    actions: [
      { label: "Play Again", step: "reset" }
    ]
  },
  reset: {
    text: "You wake up at 5:30 AM in Swindon. Rumour has it a single lorry full of cheap Ryzen bundles has spawned in an industrial estate. What do you do?",
    actions: [
      { label: "Drive to the Industrial Estate", step: "drive" },
      { label: "Stay in bed and pay UK MSRP", step: "stay" }
    ]
  }
};

// State
let tears = 14209;
let currentCategory = "all";
let currentSearch = "";
let excuseIdx = 0;

// DOM
const storeSelect = document.getElementById("store-select");
const storeHoursEl = document.getElementById("store-hours");
const tearsCountEl = document.getElementById("tears-count");
const shedTearBtn = document.getElementById("shed-tear-btn");
const checkOpenBtn = document.getElementById("check-open-btn");
const flightCalcBtn = document.getElementById("flight-calc-btn");
const heroAnswerEl = document.getElementById("hero-answer");
const productGrid = document.getElementById("product-grid");
const resultCountEl = document.getElementById("result-count");
const catalogHeadingEl = document.getElementById("catalog-heading");
const searchInput = document.getElementById("search-input");
const navTabs = document.querySelectorAll(".nav-tab");
const simTextEl = document.getElementById("sim-text");
const simActionsEl = document.getElementById("sim-actions");

function addTear() {
  tears += 1;
  tearsCountEl.textContent = tears.toLocaleString("en-GB");
}

function renderProducts() {
  const q = currentSearch.trim().toLowerCase();
  const filtered = PARODY_ITEMS.filter((item) => {
    const matchCat = currentCategory === "all" || item.category === currentCategory;
    const matchQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.note.toLowerCase().includes(q) ||
      item.specs.some((s) => s.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  resultCountEl.textContent = `Showing ${filtered.length} disappointment${filtered.length === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    productGrid.innerHTML = `<div class="empty-state"><strong>No deals found.</strong> Much like in real life.</div>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="product-card">
        <span class="card-ribbon">${item.ribbon}</span>
        <div class="card-thumb">${ICONS[item.icon]}</div>
        <div class="card-body">
          <h3 class="card-title">${item.title}</h3>
          <ul class="card-specs">
            ${item.specs.map((s) => `<li>${s}</li>`).join("")}
          </ul>
          <p class="card-note">${item.note}</p>
          <div class="card-footer">
            <div class="price-now">${item.price}</div>
            <div class="price-sub">${item.priceSub}</div>
            <button type="button" class="card-btn" data-id="${item.id}">${item.btnText}</button>
            <div class="card-reaction" id="react-${item.id}" hidden></div>
          </div>
        </div>
      </article>`
    )
    .join("");
}

// Events
storeSelect.addEventListener("change", (e) => {
  storeHoursEl.textContent = STORES[e.target.value];
});

shedTearBtn.addEventListener("click", () => {
  addTear();
});

checkOpenBtn.addEventListener("click", () => {
  heroAnswerEl.hidden = false;
  heroAnswerEl.textContent = OPEN_EXCUSES[excuseIdx % OPEN_EXCUSES.length];
  excuseIdx += 1;
});

flightCalcBtn.addEventListener("click", () => {
  heroAnswerEl.hidden = false;
  heroAnswerEl.innerHTML =
    "<strong>Boston Trip Breakdown:</strong> Ryanair/BA Economy (&pound;410) + Heathrow Express (&pound;25) + 9800X3D Bundle (&pound;320) + 20% HMRC Import VAT (&pound;64) + Pret Sandwich (&pound;7.50) = <strong>&pound;826.50</strong>. Verdict: Still somehow almost worth it.";
});

navTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    navTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    currentCategory = tab.dataset.category;
    catalogHeadingEl.textContent = tab.textContent;
    renderProducts();
  });
});

searchInput.addEventListener("input", () => {
  currentSearch = searchInput.value;
  renderProducts();
});

productGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".card-btn");
  if (!btn) return;
  const item = PARODY_ITEMS.find((p) => p.id === btn.dataset.id);
  if (!item) return;
  const reactEl = document.getElementById(`react-${item.id}`);
  reactEl.textContent = item.reaction;
  reactEl.hidden = false;
  addTear();
});

simActionsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-step]");
  if (!btn) return;
  const next = SIM_STEPS[btn.dataset.step];
  if (!next) return;
  simTextEl.textContent = next.text;
  simActionsEl.innerHTML = next.actions
    .map(
      (a, i) =>
        `<button type="button" class="${i === 0 ? "btn-primary" : "btn-secondary"}" data-step="${a.step}">${a.label}</button>`
    )
    .join("");
});

// Init
renderProducts();
