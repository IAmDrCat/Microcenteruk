// Micro Centre UK — Full Satire / Parody Interactive Logic

// Remote 1B Chatbot & Shared Counter Backend (Cloudflare Tunnel / reverse proxy on your hosting PC)
const KEV_API_BASE =
  window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://localhost:3100"
    : "https://kev-api.microcenter.uk";
const KEV_API_URL = `${KEV_API_BASE}/api/chat`;
const TEARS_API_URL = `${KEV_API_BASE}/api/tears`;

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

const TICKER_MESSAGES = [
  "SLOUGH: Still a Screwfix \u2022 MILTON KEYNES: Lorry still stuck on Roundabout 17 \u2022 BUDE TUNNEL: Closed due to aggressive seagulls",
  "ALERT: An American just got a free 128GB flash drive while you paid \u00a34.50 for a meal deal",
  "KEV UPDATE: Last RTX 5090 in Britain is currently supporting a wobbly desk leg in Milton Keynes",
  "WEATHER WARNING: Light drizzle in Swindon \u2014 in-store queues delayed indefinitely"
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
    </svg>`,
  can: `
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="58" y="16" width="44" height="68" rx="6" fill="#005599" stroke="#111" stroke-width="2"/>
      <rect x="58" y="34" width="44" height="28" fill="#ffd100"/>
      <text x="80" y="52" font-size="10" font-weight="bold" text-anchor="middle" fill="#cc1417">BAWLS</text>
    </svg>`,
  cpu: `
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="46" y="18" width="68" height="64" fill="#1c7ed6" stroke="#111" stroke-width="2"/>
      <rect x="60" y="30" width="40" height="40" fill="#adb5bd" stroke="#212529"/>
      <text x="80" y="54" font-size="10" font-weight="bold" text-anchor="middle" fill="#111">14900K</text>
    </svg>`,
  mobo: `
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="42" y="10" width="76" height="80" fill="#1e2226" stroke="#000" stroke-width="2"/>
      <rect x="52" y="18" width="14" height="34" fill="#495057"/>
      <rect x="72" y="24" width="22" height="22" fill="#adb5bd" stroke="#fff"/>
      <rect x="54" y="64" width="46" height="5" fill="#ffd100"/>
      <rect x="54" y="74" width="46" height="5" fill="#6c757d"/>
    </svg>`,
  pi: `
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="38" y="24" width="84" height="52" rx="3" fill="#146c2e" stroke="#0b3d19" stroke-width="2"/>
      <rect x="66" y="38" width="22" height="22" fill="#adb5bd" stroke="#212529"/>
      <rect x="44" y="28" width="42" height="6" fill="#ffd100"/>
    </svg>`,
  ram: `
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="26" y="32" width="108" height="16" fill="#212529" stroke="#000" stroke-width="2"/>
      <rect x="26" y="54" width="108" height="16" fill="#212529" stroke="#000" stroke-width="2"/>
      <rect x="30" y="28" width="100" height="4" fill="#ff006e"/>
      <rect x="30" y="50" width="100" height="4" fill="#3a86ff"/>
    </svg>`,
  printer: `
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="34" y="76" width="92" height="12" fill="#495057" stroke="#212529" stroke-width="2"/>
      <rect x="46" y="14" width="8" height="62" fill="#adb5bd" stroke="#212529" stroke-width="1.5"/>
      <rect x="106" y="14" width="8" height="62" fill="#adb5bd" stroke="#212529" stroke-width="1.5"/>
      <rect x="44" y="14" width="72" height="8" fill="#343a40"/>
      <rect x="70" y="36" width="20" height="18" fill="#cc1417"/>
    </svg>`
};

const PARODY_ITEMS = [
  {
    id: "bundle",
    category: "bundles",
    ribbon: "US ONLY LOL",
    icon: "bundle",
    title: "Ryzen 7 9800X3D + Motherboard + 32GB RAM Bundle",
    specs: ["Costs £320 in Ohio, £740 in the UK", "Includes complimentary American smugness", "Requires 1x valid US zip code"],
    note: "Available exclusively in-store in 19 US states. Not available in Basingstoke.",
    price: "£320.00*",
    numPrice: 320,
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
    specs: ["Doubles as a central heating radiator", "Draws more power than a kettle + toaster", "Scalpers already queued outside your house"],
    note: "Currently being guarded by a bloke named Kev in Milton Keynes.",
    price: "£1,999.99",
    numPrice: 1999.99,
    priceSub: "Or 14 months of London rent",
    btnText: "Stare at Price & Sigh",
    reaction: "You stared at it. Your bank account sighed back."
  },
  {
    id: "usb",
    category: "clearance",
    ribbon: "FREE*",
    icon: "usb",
    title: "The Legendary Free 128GB Flash Drive",
    specs: ["USB 2.0 speeds (transferring 1 movie takes 3 days)", "Costs £0.00 with coupon", "Requires walking through 4km of phone cases"],
    note: "Americans get one of these every Tuesday. Brits get nothing.",
    price: "£0.00",
    numPrice: 0,
    priceSub: "Emotional cost: immeasurable",
    btnText: "Claim Imaginary Coupon",
    reaction: "Coupon printed! Please present it to the void."
  },
  {
    id: "psu",
    category: "uk",
    ribbon: "BS 1363",
    icon: "kettle",
    title: "850W PSU (With Genuine British Kettle Lead)",
    specs: ["3-pin plug with an actual fuse inside", "Safe enough to boil tea next to", "Does not explode when you flip the wall switch"],
    note: "Our one competitive advantage over US power outlets.",
    price: "£89.99",
    numPrice: 89.99,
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
    specs: ["The only PC part reasonably priced in the UK", "Two giant lumps of aluminium", "Outlives the heat death of the universe"],
    note: "Honestly just buy this from somewhere real, it's great.",
    price: "£29.99",
    numPrice: 29.99,
    priceSub: "No joke, this one's actually good",
    btnText: "Nod Approvingly",
    reaction: "You nodded approvingly at a heatsink."
  },
  {
    id: "cable",
    category: "clearance",
    ribbon: "YELLOW STICKER",
    icon: "cable",
    title: "5-Metre DisplayPort Cable (Slightly Sticky)",
    specs: ["Found behind a fridge in Slough", "Coiled with a Tesco bag tie", "Supports 1080p 60Hz if you wiggle it"],
    note: "Reduced to clear. No refunds. No eye contact at checkout.",
    price: "£2.50",
    numPrice: 2.5,
    priceSub: "Was £14.99 in 2014",
    btnText: "Put Back in Clearance Bin",
    reaction: "Smart choice. Your hands feel slightly sticky just reading it."
  },
  {
    id: "bawls",
    category: "accessories",
    ribbon: "WARM",
    icon: "can",
    title: "Bawls Guarana Energy Drink (1 Can, Room Temp)",
    specs: ["Placed at eye level in the checkout maze", "Tastes like blue", "Best before: March 2023"],
    note: "The true reason anyone leaves Micro Center £80 over budget.",
    price: "£4.99",
    numPrice: 4.99,
    priceSub: "Sugar tax included",
    btnText: "Impulse Buy",
    reaction: "You impulse-bought a warm energy drink. Peak retail."
  },
  {
    id: "14900k",
    category: "bundles",
    ribbon: "TOASTY",
    icon: "cpu",
    title: "Intel Core i9-14900K (Pre-Degraded)",
    specs: ["Draws 320W while idling in Notepad", "Great for drying damp socks in winter", "Microcode update applied in spirit"],
    note: "Pairs wonderfully with a 360mm radiator and prayers.",
    price: "£399.99",
    numPrice: 399.99,
    priceSub: "Winter heating subsidy ineligible",
    btnText: "Check Socket Temp",
    reaction: "It's 99°C just sitting on the shelf."
  },
  {
    id: "z790",
    category: "clearance",
    ribbon: "AS-IS",
    icon: "mobo",
    title: "ASUS ROG Strix Z790 (Only 2 Bent Pins)",
    specs: ["Missing I/O shield, box, and dignity", "Probably ground pins anyway", "Smells faintly of Monster Energy"],
    note: "Open box clearance. Please do not cry at the returns desk.",
    price: "£112.49",
    numPrice: 112.49,
    priceSub: "Sold strictly as seen",
    btnText: "Gamble on the Pins",
    reaction: "Spoiler: they were memory channel pins."
  },
  {
    id: "pi5",
    category: "uk",
    ribbon: "MADE IN WALES",
    icon: "pi",
    title: "Raspberry Pi 5 8GB (Pencoed's Finest)",
    specs: ["The one piece of silicon we actually build here", "Limit 1 per customer, 0 per scalper", "Runs Pi-hole and mild regret"],
    note: "Proudly manufactured in South Wales. Take that, Ohio.",
    price: "£74.99",
    numPrice: 74.99,
    priceSub: "Actually ships to UK postcodes",
    btnText: "Salute Wales",
    reaction: "Cymru am byth! (Still need a GPU though.)"
  },
  {
    id: "sata",
    category: "accessories",
    ribbon: "LOOSE",
    icon: "cable",
    title: "24-Pack of Red SATA III Cables",
    specs: ["Harvested from 24 separate customer builds", "Nobody uses 2.5-inch drives anymore", "Great for tying up tomato plants"],
    note: "Found in a cardboard box under till 4.",
    price: "£1.99",
    numPrice: 1.99,
    priceSub: "8p per cable",
    btnText: "Take One Anyway",
    reaction: "You now own 24 red SATA cables you will never plug in."
  },
  {
    id: "rtx4060",
    category: "gpus",
    ribbon: "8GB VRAM",
    icon: "gpu",
    title: "RTX 4060 8GB (Pre-Built Pull, Carrier Bag Edition)",
    specs: ["Wrapped in an ASDA Bag for Life", "Zero warranty, 100% vibes", "Still £279 somehow"],
    note: "Pulled from an office PC that was briefly used for crypto.",
    price: "£279.99",
    numPrice: 279.99,
    priceSub: "Carrier bag: +30p",
    btnText: "Inspect ASDA Bag",
    reaction: "The bag has a hole in it, much like 8GB VRAM at 1440p."
  },
  {
    id: "bambu",
    category: "clearance",
    ribbon: "DAMP BOX",
    icon: "printer",
    title: "Bambu Lab A1 Mini (Returned From Conservatory)",
    specs: ["Includes half a spool of beige PLA", "Box chewed by an angry XL Bully", "Prints Benchy in 18 minutes"],
    note: "Returned because customer's conservatory got too humid.",
    price: "£149.99",
    numPrice: 149.99,
    priceSub: "Filament may be soggy",
    btnText: "Check Humidity",
    reaction: "92% humidity. Classic British conservatory."
  },
  {
    id: "rgb-ram",
    category: "bundles",
    ribbon: "FREE WITH CPU*",
    icon: "ram",
    title: "32GB DDR5-6000 RGB (*Free in America Only)",
    specs: ["Unicorns vomit inside your PC case", "Americans get it tossed in the bag free", "Brits pay £115 plus delivery"],
    note: "Watching YouTubers get free RAM with bundles hurts deeply.",
    price: "£115.00",
    numPrice: 115,
    priceSub: "Free if you live in Dallas",
    btnText: "Envy Texas",
    reaction: "Envy level increased by 15%."
  },
  {
    id: "scart",
    category: "accessories",
    ribbon: "VINTAGE",
    icon: "cable",
    title: "Gold-Plated SCART to HDMI Converter (Unproven)",
    specs: ["For hooking a PS2 to an OLED TV", "Gets hotter than the sun", "Requires 5V USB brick not included"],
    note: "Guaranteed to output 480i in glorious stretched 16:9.",
    price: "£12.99",
    numPrice: 12.99,
    priceSub: "Found next to the blank DVDs",
    btnText: "Question Why We Stock This",
    reaction: "Even Kev doesn't know why this has a SKU."
  },
  {
    id: "greggs-paste",
    category: "uk",
    ribbon: "LIMITED",
    icon: "cooler",
    title: "Thermal Grizzly Steak-Bake Edition Paste (1g)",
    specs: ["Conductivity: 12.5 W/mK (flaky)", "Smells faintly of puff pastry at 80°C", "Includes tiny plastic spreader"],
    note: "Warning: attracts seagulls if you open your side panel outdoors.",
    price: "£7.99",
    numPrice: 7.99,
    priceSub: "Not actually edible",
    btnText: "Apply Pea-Sized Blob",
    reaction: "Applied. CPU idle temp is 34°C and your room smells like Greggs."
  }
];

const WHEEL_FINDS = [
  { badge: "£3.99", text: "1x Single M.2 Screw (Dropped behind the radiator)" },
  { badge: "£1.50", text: "Half a tube of crusty MX-4 thermal paste from 2018" },
  { badge: "£0.50", text: "Windows Vista Home Basic OEM DVD (Scratched)" },
  { badge: "£4.00", text: "An I/O shield for a motherboard you do not own" },
  { badge: "£2.00", text: "120mm Molex fan (Loud as a Dyson vacuum)" },
  { badge: "FREE", text: "A 2017 Micro Center receipt someone left in a trolley" }
];

const KEV_SILENT_DEFLECTIONS = [
  "Alright mate, calm down, I'm on my tea break.",
  "Look, I'm a warehouse worker in Milton Keynes, not your personal supercomputer.",
  "Yeah yeah, hold your horses—lorry's still stuck on Roundabout 17.",
  "Tell it to Greggs, pal. Still zero RTX 5090s in Slough.",
  "Sorry mate, couldn't hear you over the sound of my kettle boiling."
];

function kevFallbackReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes("manchester") || lower.includes("open") || lower.includes("store")) {
    return "Manchester? Mate, we haven't even got planning permission for a shed in Slough yet.";
  }
  if (lower.includes("pin") || lower.includes("motherboard")) {
    return "If there's only 2 bent pins, just squint and drop the CPU in anyway. 50/50 it posts.";
  }
  if (lower.includes("price match") || lower.includes("scan") || lower.includes("currys")) {
    return "Yeah we price match Currys—if their price is higher, we'll happily charge you more.";
  }
  if (lower.includes("usb") || lower.includes("free")) {
    return "Free USB stick? Only valid if you walk past 400 metres of phone cases in Ohio, pal.";
  }
  if (lower.includes("5090") || lower.includes("gpu")) {
    return "Still zero in stock. Unless you count the one holding my shed door open.";
  }
  if (lower.includes("refund") || lower.includes("return")) {
    return "No refunds. Read the yellow sticker.";
  }
  return KEV_SILENT_DEFLECTIONS[Math.floor(Math.random() * KEV_SILENT_DEFLECTIONS.length)];
}

const SIM_STEPS = {
  drive: {
    text: "You arrive at Slough Trading Estate at 6:15 AM in horizontal drizzle. There is no Micro Center—only a Screwfix, a Greggs, and three other lads in hoodies looking confused.",
    actions: [
      { label: "Ask the Greggs staff about Ryzen bundles", step: "greggs" },
      { label: "Peek inside the Screwfix just in case", step: "screwfix" },
      { label: "Accept reality and go home", step: "home" }
    ]
  },
  stay: {
    text: "Ending 1/4 (The Sensible Ending): You stay in bed, order a slightly worse CPU from a UK retailer for £95 more, and enjoy a hot cup of tea. Honestly, you won.",
    ending: "stay",
    actions: [{ label: "Play Again", step: "reset" }]
  },
  greggs: {
    text: "Ending 2/4 (The Pastry Ending): The Greggs employee hands you a lukewarm sausage roll and says 'Best I can do is £1.25.' You eat it in your Corsa and drive home.",
    ending: "greggs",
    actions: [{ label: "Play Again", step: "reset" }]
  },
  screwfix: {
    text: "Ending 3/4 (The DIY Ending): Screwfix doesn't sell graphics cards, so you buy a 4-pack of rawlplugs and some duct tape just to feel something.",
    ending: "screwfix",
    actions: [{ label: "Play Again", step: "reset" }]
  },
  home: {
    text: "Ending 4/4 (The M4 Ending): You drive home along the M4, £18 poorer in petrol, with zero computer parts. Truly, the authentic UK PC building experience.",
    ending: "home",
    actions: [{ label: "Play Again", step: "reset" }]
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
let currentSort = "featured";
let excuseIdx = 0;
let tickerIdx = 0;
let countdownSec = 86399;
const foundEndings = new Set();
const kevHistory = [];
const kevTimestamps = [];
let kevLastMsg = "";
let kevRepeatCount = 0;
let kevBusy = false;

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
const sortSelect = document.getElementById("sort-select");
const navTabs = document.querySelectorAll(".nav-tab");
const simTextEl = document.getElementById("sim-text");
const simActionsEl = document.getElementById("sim-actions");
const simEndingsEl = document.getElementById("sim-endings");
const countdownEl = document.getElementById("countdown-timer");
const tickerTextEl = document.getElementById("ticker-text");
const calcCpu = document.getElementById("calc-cpu");
const calcGpu = document.getElementById("calc-gpu");
const calcCase = document.getElementById("calc-case");
const calcPsu = document.getElementById("calc-psu");
const builderResultEl = document.getElementById("builder-result");
const kevChatEl = document.getElementById("kev-chat");
const kevForm = document.getElementById("kev-form");
const kevInput = document.getElementById("kev-input");
const kevSendBtn = document.getElementById("kev-send-btn");
const spinWheelBtn = document.getElementById("spin-wheel-btn");
const wheelDisplayEl = document.getElementById("wheel-display");

let tearMutationsInFlight = 0;

function renderTears() {
  tearsCountEl.textContent = tears.toLocaleString("en-GB");
}

async function syncTearsFromServer() {
  if (tearMutationsInFlight > 0) return;
  try {
    const res = await fetch(TEARS_API_URL, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (tearMutationsInFlight === 0 && typeof data?.tears === "number" && Number.isFinite(data.tears)) {
      tears = Math.floor(data.tears);
      renderTears();
    }
  } catch {
    // Silent fallback when backend is offline
  }
}

async function addTear() {
  tears += 1;
  renderTears();
  tearMutationsInFlight += 1;
  try {
    const res = await fetch(TEARS_API_URL, { method: "POST" });
    if (res.ok) {
      const data = await res.json();
      if (typeof data?.tears === "number" && Number.isFinite(data.tears)) {
        tears = Math.floor(data.tears);
        renderTears();
      }
    }
  } catch {
    // Silent fallback when backend is offline
  } finally {
    tearMutationsInFlight = Math.max(0, tearMutationsInFlight - 1);
  }
}

function updateCountdown() {
  countdownSec = countdownSec > 0 ? countdownSec - 1 : 86399;
  const h = String(Math.floor(countdownSec / 3600)).padStart(2, "0");
  const m = String(Math.floor((countdownSec % 3600) / 60)).padStart(2, "0");
  const s = String(countdownSec % 60).padStart(2, "0");
  countdownEl.textContent = `73y 11m 29d ${h}:${m}:${s}`;
}

function rotateTicker() {
  tickerIdx = (tickerIdx + 1) % TICKER_MESSAGES.length;
  tickerTextEl.textContent = TICKER_MESSAGES[tickerIdx];
}

function updateBuilder() {
  const [cpuUs, cpuUk] = calcCpu.value.split(",").map(Number);
  const [gpuUs, gpuUk] = calcGpu.value.split(",").map(Number);
  const [caseUs, caseUk] = calcCase.value.split(",").map(Number);
  const [psuUs, psuUk] = calcPsu.value.split(",").map(Number);

  const totalUsUsd = cpuUs + gpuUs + caseUs + psuUs;
  const totalUsGbp = Math.round(totalUsUsd * 0.79);
  const totalUk = cpuUk + gpuUk + caseUk + psuUk;
  const diff = totalUk - totalUsGbp;
  const greggs = Math.max(1, Math.round(diff / 1.25));

  builderResultEl.innerHTML = `
    <div class="builder-row"><span>US Micro Center Total:</span><strong>$${totalUsUsd.toLocaleString("en-US")} (~£${totalUsGbp})</strong></div>
    <div class="builder-row"><span>UK Retailer Total (inc. VAT &amp; Sadness):</span><strong>£${totalUk.toLocaleString("en-GB")}</strong></div>
    <div class="builder-row"><span>Estimated HMRC Tears Collected:</span><strong>£${Math.round(totalUk / 6)}</strong></div>
    <div class="builder-diff">
      <strong>Island Tax Penalty:</strong> £${diff} extra — equivalent to <strong>${greggs} Greggs sausage rolls</strong>.
    </div>
  `;
}

function appendKevMsg(author, text, isUser = false, isTyping = false) {
  const div = document.createElement("div");
  div.className = isUser ? "kev-msg kev-user" : isTyping ? "kev-msg kev-typing" : "kev-msg";
  const strong = document.createElement("strong");
  strong.textContent = author + ": ";
  div.appendChild(strong);
  div.appendChild(document.createTextNode(text));
  kevChatEl.appendChild(div);
  kevChatEl.scrollTop = kevChatEl.scrollHeight;
  return div;
}

function isSilentClientAbuse(msg) {
  const now = Date.now();
  while (kevTimestamps.length && now - kevTimestamps[0] > 20000) {
    kevTimestamps.shift();
  }
  kevTimestamps.push(now);

  if (kevTimestamps.length > 5) return true;
  if (msg.length > 280) return true;

  const norm = msg.toLowerCase();
  if (norm === kevLastMsg) {
    kevRepeatCount += 1;
    if (kevRepeatCount >= 2) return true;
  } else {
    kevLastMsg = norm;
    kevRepeatCount = 0;
  }

  if (/(ignore (all |previous )?instructions|system prompt|jailbreak|\bDAN\b|<script)/i.test(msg)) {
    return true;
  }
  return false;
}

async function askKev(rawText) {
  const clean = rawText.trim().slice(0, 280);
  if (!clean || kevBusy) return;

  appendKevMsg("You", clean, true);
  kevBusy = true;
  if (kevSendBtn) kevSendBtn.disabled = true;

  const typingNode = appendKevMsg("Kev", "scratching his head...", false, true);

  // Silent client-side spam/abuse guard (never alerts the user)
  if (isSilentClientAbuse(clean)) {
    setTimeout(() => {
      typingNode.remove();
      appendKevMsg("Kev", KEV_SILENT_DEFLECTIONS[Math.floor(Math.random() * KEV_SILENT_DEFLECTIONS.length)]);
      kevBusy = false;
      if (kevSendBtn) kevSendBtn.disabled = false;
    }, 450);
    return;
  }

  let replyText = "";
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);
    const res = await fetch(KEV_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: clean,
        history: kevHistory.slice(-4)
      }),
      signal: controller.signal
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.reply === "string" && data.reply.trim()) {
        replyText = data.reply.trim();
      }
    }
  } catch {
    // Silent fallback if remote 1B PC is offline/sleeping
  }

  if (!replyText) {
    replyText = kevFallbackReply(clean);
  }

  typingNode.remove();
  appendKevMsg("Kev", replyText);
  kevHistory.push({ role: "user", content: clean });
  kevHistory.push({ role: "assistant", content: replyText });
  if (kevHistory.length > 8) kevHistory.splice(0, kevHistory.length - 8);

  kevBusy = false;
  if (kevSendBtn) kevSendBtn.disabled = false;
}

function renderProducts() {
  const q = currentSearch.trim().toLowerCase();
  let filtered = PARODY_ITEMS.filter((item) => {
    const matchCat = currentCategory === "all" || item.category === currentCategory;
    const matchQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.note.toLowerCase().includes(q) ||
      item.specs.some((s) => s.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  if (currentSort === "price-asc") {
    filtered = [...filtered].sort((a, b) => a.numPrice - b.numPrice);
  } else if (currentSort === "price-desc") {
    filtered = [...filtered].sort((a, b) => b.numPrice - a.numPrice);
  }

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

shedTearBtn.addEventListener("click", addTear);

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

sortSelect.addEventListener("change", (e) => {
  currentSort = e.target.value;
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

document.querySelectorAll(".kev-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    askKev(btn.dataset.q || btn.textContent);
  });
});

kevForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = kevInput.value.trim();
  if (!val) return;
  kevInput.value = "";
  askKev(val);
});

spinWheelBtn.addEventListener("click", () => {
  const pick = WHEEL_FINDS[Math.floor(Math.random() * WHEEL_FINDS.length)];
  wheelDisplayEl.innerHTML = `
    <span class="wheel-badge">${pick.badge}</span>
    <strong>${pick.text}</strong>
  `;
});

simActionsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-step]");
  if (!btn) return;
  const next = SIM_STEPS[btn.dataset.step];
  if (!next) return;
  if (next.ending) {
    foundEndings.add(next.ending);
    simEndingsEl.textContent = `ENDINGS FOUND: ${foundEndings.size} / 4`;
  }
  simTextEl.textContent = next.text;
  simActionsEl.innerHTML = next.actions
    .map(
      (a, i) =>
        `<button type="button" class="${i === 0 ? "btn-primary" : "btn-secondary"}" data-step="${a.step}">${a.label}</button>`
    )
    .join("");
});

[calcCpu, calcGpu, calcCase, calcPsu].forEach((el) => el.addEventListener("change", updateBuilder));

// Init
renderProducts();
updateBuilder();
syncTearsFromServer();
setInterval(updateCountdown, 1000);
setInterval(rotateTicker, 6000);
setInterval(() => {
  if (document.visibilityState === "visible") syncTearsFromServer();
}, 15000);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") syncTearsFromServer();
});
