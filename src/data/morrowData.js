export const MORROW_HERO_MEDIA = {
  videoSrc: "/media/hero-film.mp4",
  posterSrc: "/media/hero-poster.jpg",
  caption: "Field Dispatch · Clean water & care",
};

export const MORROW_MENU_ITEMS = [
  {
    index: "01",
    label: "Our Story",
    href: "#mission",
    chapter: "Boston, MA",
    note: "Founded 2019 · Fort Point",
    image: "/media/morrow-founders-group.jpg",
  },
  {
    index: "02",
    label: "Care Programs",
    href: "#programs",
    chapter: "Elder & Youth Care",
    note: "Elder homes, orphanages & clean water",
    image: "/media/morrow-elder-care.jpg",
  },
  {
    index: "03",
    label: "Field Strip",
    href: "#chapters",
    chapter: "U.S. & East Africa",
    note: "Interactive photographic reel",
    image: "/media/morrow-kenya-school.jpg",
  },
  {
    index: "04",
    label: "Field Archive",
    href: "#archive",
    chapter: "Documentary Record",
    note: "16 verified field photographs",
    image: "/media/morrow-detroit-children-home.jpg",
  },
  {
    index: "05",
    label: "Civic Ledger",
    href: "#ledger",
    chapter: "FY 2025–2026 Audit",
    note: "91% direct program allocation",
    image: "/media/africa-water-pump.jpg",
  },
  {
    index: "06",
    label: "Partner & Visit",
    href: "#partner",
    chapter: "Join Dispatch",
    note: "Volunteer & chapter directory",
    image: "/media/morrow-savannah-elder-walk.jpg",
  },
];

export const MORROW_STORY = {
  eyebrow: "A humanitarian trust built on quiet presence.",
  originMeta: "Founded in Boston, Massachusetts · 2019",
  headline:
    "Morrow began when four American social workers, nurses, and civic builders pooled their savings to keep one neighborhood elder house and one youth shelter open without waitlists.",
  paragraphs: [
    "Seven years later, the trust operates residential old-age homes and children's houses across the United States alongside clean water boreholes, orphanage schools, and maternal clinics in East Africa.",
    "Rather than running distant awareness campaigns, Morrow leases and builds permanent local houses staffed by paid neighbors — where elders age in dignity, orphaned children grow up in steady homes, and rural communities own their own wells.",
  ],
};

export const MORROW_LEADERSHIP = {
  image: "/media/morrow-founders-group.jpg",
  caption:
    "Morrow trustees and regional directors reviewing quarterly allocations in Fort Point, Boston",
  members: [
    {
      name: "Simone Baptiste",
      role: "Co-founder & Executive Trustee",
      city: "Boston, MA",
    },
    {
      name: "Mateo Alvarez",
      role: "Director of Youth & Children's Homes",
      city: "Detroit, MI",
    },
    {
      name: "Dr. Priya Nair",
      role: "Director of East Africa Water & Clinics",
      city: "Nairobi, Kenya",
    },
    {
      name: "thomas Harlan",
      role: "Director of Elder Care & Stewardship",
      city: "Savannah, GA",
    },
  ].map((m) => ({
    ...m,
    name: m.name.charAt(0).toUpperCase() + m.name.slice(1),
  })),
};

export const MORROW_PROGRAMS = [
  {
    id: "elder-homes",
    number: "01",
    title: "Neighborhood Elder Care Homes",
    stat: "140 Residents · Free Long-Term Care",
    description:
      "Small-scale residential elder houses in Boston and Savannah where low-income seniors receive round-the-clock nursing care, sunlit gardens, warm family meals, and daily companionship from neighborhood volunteers.",
    image: "/media/morrow-elder-care.jpg",
    caption:
      "Afternoon tea and photo albums at South End Elder House, Boston",
  },
  {
    id: "orphanages",
    number: "02",
    title: "Children's Homes & Orphanage Schools",
    stat: "420 Youth Scholars · Ages 5–18",
    description:
      "Family-sized children's houses in Detroit paired with primary orphanage schools in Kenya and Tanzania — providing safe beds, evening tutors, hot suppers, and vocational apprenticeships through adulthood.",
    image: "/media/morrow-detroit-children-home.jpg",
    caption:
      "Evening meal and shared reading at Morrow Children's House, Detroit",
  },
  {
    id: "africa-aid",
    number: "03",
    title: "East Africa Clean Water & Clinics",
    stat: "38 Boreholes · 6 Rural Clinics",
    description:
      "Solar-fed deep village wells, rural maternity clinics, and local harvest kitchens across Kenya and Tanzania — engineered and maintained by community technicians trained on-site.",
    image: "/media/africa-water-pump.jpg",
    caption:
      "Newly commissioned solar borehole in Arusha serving 1,400 residents",
  },
];

export const MORROW_CHAPTERS = [
  {
    id: "boston",
    code: "01",
    city: "Boston, MA",
    timezone: "America/New_York",
    coords: [42.3601, -71.0589],
    coordLabel: "42.36° N · 71.06° W",
    established: "2019",
    commonsName: "South End Elder House & HQ",
    address: "112 South St, Boston, MA",
    lead: "Simone Baptiste",
    focus: "Foundation HQ & 64-bed subsidized elder home",
    hours: "Open daily · 07:00–21:00",
    annualMetric: "24,800",
    metricLabel: "Annual elder care & family visit hours",
    image: "/media/morrow-elder-care.jpg",
    summary:
      "Our founding American headquarters and residential elder care house — combining full-time geriatric nursing with a sunlit neighborhood library open to visiting families.",
  },
  {
    id: "detroit",
    code: "02",
    city: "Detroit, MI",
    timezone: "America/Detroit",
    coords: [42.3314, -83.0458],
    coordLabel: "42.33° N · 83.05° W",
    established: "2021",
    commonsName: "Morrow Children's House & Guild",
    address: "1840 Vernor Hwy, Detroit, MI",
    lead: "Mateo Alvarez",
    focus: "Residential youth shelter, pantry & craft training",
    hours: "24/7 Residential · Guild 15:00–20:00",
    annualMetric: "118",
    metricLabel: "Children & teens housed and tutored yearly",
    image: "/media/morrow-detroit-children-home.jpg",
    summary:
      "Four restored brick townhomes offering long-term foster refuge, nightly hot meals, and paid carpentry & design apprenticeships for teens aging out of care.",
  },
  {
    id: "savannah",
    code: "03",
    city: "Savannah, GA",
    timezone: "America/New_York",
    coords: [32.0809, -81.0912],
    coordLabel: "32.08° N · 81.09° W",
    established: "2022",
    commonsName: "Live Oak Senior Sanctuary",
    address: "214 E Hall St, Savannah, GA",
    lead: "Thomas Harlan",
    focus: "Dementia-friendly elder home & respite garden",
    hours: "Open daily · 08:00–20:00",
    annualMetric: "76",
    metricLabel: "Seniors in zero-cost residential care",
    image: "/media/morrow-savannah-elder-walk.jpg",
    summary:
      "A shaded coastal elder home built around accessible brick garden walkways, afternoon porch music, and free respite support for working caregiving families.",
  },
  {
    id: "nairobi",
    code: "04",
    city: "Nairobi, Kenya",
    timezone: "Africa/Nairobi",
    coords: [-1.2921, 36.8219],
    coordLabel: "1.29° S · 36.82° E",
    established: "2023",
    commonsName: "Rift Valley Children's & Water Trust",
    address: "Ngong Road Field Office, Nairobi",
    lead: "Dr. Priya Nair",
    focus: "Orphanage primary schools, boreholes & clinics",
    hours: "Mon–Sat · 07:30–18:30",
    annualMetric: "18,400",
    metricLabel: "Villagers served with daily clean water",
    image: "/media/morrow-kenya-school.jpg",
    summary:
      "Coordinating 22 solar borehole wells, maternal health outposts, and residential orphanage classrooms staffed entirely by local Kenyan teachers and engineers.",
  },
  {
    id: "arusha",
    code: "05",
    city: "Arusha, Tanzania",
    timezone: "Africa/Dar_es_Salaam",
    coords: [-3.3869, 36.683],
    coordLabel: "3.39° S · 36.68° E",
    established: "2024",
    commonsName: "Meru Rural Health & Harvest Hub",
    address: "Sokoine Rd, Arusha, Tanzania",
    lead: "Dr. Neema Moshi",
    focus: "Community health workers, wells & school meals",
    hours: "Mon–Sat · 07:30–18:00",
    annualMetric: "64,200",
    metricLabel: "School lunches & clinic visits funded",
    image: "/media/africa-health-nurses.jpg",
    summary:
      "Training neighborhood health workers in sanitation and pediatric nutrition while connecting cooperative village farms directly to primary school kitchens.",
  },
];

export const MORROW_CIRCULAR_ITEMS = [
  {
    image: "/media/morrow-elder-care.jpg",
    text: "Boston · Elder House",
    branch: "Boston, MA",
    category: "Elder Care",
    caption:
      "Caregivers and volunteers sharing afternoon tea with residents at South End Elder House",
  },
  {
    image: "/media/morrow-kenya-school.jpg",
    text: "Nairobi · Primary School",
    branch: "Nairobi, Kenya",
    category: "Africa Aid",
    caption:
      "Morrow volunteers and Kenyan educators sharing books and water flasks outdoors",
  },
  {
    image: "/media/morrow-detroit-children-home.jpg",
    text: "Detroit · Children's House",
    branch: "Detroit, MI",
    category: "Orphanages",
    caption:
      "House mentors serving hot soup and evening storybooks at Morrow Children's House",
  },
  {
    image: "/media/africa-water-pump.jpg",
    text: "Arusha · Clean Water",
    branch: "Arusha, Tanzania",
    category: "Africa Aid",
    caption:
      "Mother with child drawing clean borehole water at a newly commissioned village pump",
  },
  {
    image: "/media/morrow-savannah-elder-walk.jpg",
    text: "Savannah · Senior Walk",
    branch: "Savannah, GA",
    category: "Elder Care",
    caption:
      "Evening garden walk with seniors and residential caregivers under Savannah live oaks",
  },
  {
    image: "/media/morrow-albuquerque-table.jpg",
    text: "Albuquerque · Field Kitchen",
    branch: "Albuquerque, NM",
    category: "Field Kitchens",
    caption:
      "Volunteers preparing fresh farm crates and communal meals in the courtyard",
  },
  {
    image: "/media/africa-health-nurses.jpg",
    text: "Kenya · Rural Clinics",
    branch: "Nairobi, Kenya",
    category: "Africa Aid",
    caption:
      "Rural clinic nurses standing outside a maternal and pediatric care outpost",
  },
];

export const MORROW_ARCHIVE_ITEMS = [
  {
    id: "arch-1",
    img: "/media/morrow-elder-care.jpg",
    width: 1152,
    height: 864,
    category: "Elder Care",
    branch: "Boston, MA",
    title: "South End Elder House",
    caption:
      "Caregivers and volunteers sharing afternoon tea and photo albums with residents at South End Elder House",
  },
  {
    id: "arch-2",
    img: "/media/morrow-savannah-elder-walk.jpg",
    width: 864,
    height: 1152,
    category: "Elder Care",
    branch: "Savannah, GA",
    title: "Live Oak Garden Walk",
    caption:
      "Evening garden walk with seniors and residential caregivers under Savannah live oaks",
  },
  {
    id: "arch-3",
    img: "/media/morrow-kenya-school.jpg",
    width: 1152,
    height: 864,
    category: "Africa Aid",
    branch: "Nairobi, Kenya",
    title: "Rift Valley Courtyard Class",
    caption:
      "Morrow volunteers and Kenyan educators sharing illustrated books and clean water flasks at Rift Valley Primary",
  },
  {
    id: "arch-4",
    img: "/media/morrow-detroit-children-home.jpg",
    width: 1152,
    height: 864,
    category: "Orphanages",
    branch: "Detroit, MI",
    title: "Evening Table in Detroit",
    caption:
      "House mentors serving warm supper and evening storybooks at Morrow Children's House in Detroit",
  },
  {
    id: "arch-5",
    img: "/media/africa-water-pump.jpg",
    width: 2000,
    height: 1328,
    category: "Africa Aid",
    branch: "Arusha, Tanzania",
    title: "Solar Borehole Station",
    caption:
      "Mother with child drawing clean borehole water at a newly commissioned community pump",
  },
  {
    id: "arch-6",
    img: "/media/morrow-detroit-fellowship.jpg",
    width: 864,
    height: 1152,
    category: "Orphanages",
    branch: "Detroit, MI",
    title: "Youth Carpentry Guild",
    caption:
      "Youth residential scholars learning architectural timber craft with senior guild mentors",
  },
  {
    id: "arch-7",
    img: "/media/africa-classroom-hands.jpg",
    width: 2000,
    height: 1333,
    category: "Orphanages",
    branch: "Nairobi, Kenya",
    title: "Morning Literacy Circle",
    caption:
      "Students raising hands during morning literacy class at a Morrow partner children's school",
  },
  {
    id: "arch-8",
    img: "/media/morrow-albuquerque-table.jpg",
    width: 1152,
    height: 864,
    category: "Field Kitchens",
    branch: "Albuquerque, NM",
    title: "Courtyard Harvest Kitchen",
    caption:
      "Volunteers preparing fresh farm crates and communal meals at the Albuquerque courtyard kitchen",
  },
  {
    id: "arch-9",
    img: "/media/africa-health-nurses.jpg",
    width: 2000,
    height: 1332,
    category: "Africa Aid",
    branch: "Nairobi, Kenya",
    title: "Maternal Health Outpost",
    caption:
      "Rural clinic nurses standing outside a maternal and pediatric care outpost",
  },
  {
    id: "arch-10",
    img: "/media/africa-water-village.jpg",
    width: 2000,
    height: 1328,
    category: "Africa Aid",
    branch: "Nairobi, Kenya",
    title: "Village Water Gathering",
    caption:
      "Neighbors gathering beneath palms to inaugurate a solar-fed village water station",
  },
  {
    id: "arch-11",
    img: "/media/africa-mentor-reading.jpg",
    width: 2000,
    height: 1332,
    category: "Orphanages",
    branch: "Arusha, Tanzania",
    title: "Evening Study Mentoring",
    caption:
      "Volunteer educator reviewing digital lessons with residential school youths",
  },
  {
    id: "arch-12",
    img: "/media/us-food-bank-volunteers.jpg",
    width: 2000,
    height: 1333,
    category: "Field Kitchens",
    branch: "Detroit, MI",
    title: "Neighborhood Pantry Hall",
    caption:
      "Local volunteers coordinating weekly family pantry boxes at the community distribution hall",
  },
  {
    id: "arch-13",
    img: "/media/africa-health-outreach.jpg",
    width: 2000,
    height: 1600,
    category: "Africa Aid",
    branch: "Arusha, Tanzania",
    title: "Sanitation Training",
    caption:
      "Community health workers completing evening sanitation and clinical training",
  },
  {
    id: "arch-14",
    img: "/media/africa-map-lesson.jpg",
    width: 2000,
    height: 1124,
    category: "Africa Aid",
    branch: "Nairobi, Kenya",
    title: "Geography & Learning Kits",
    caption:
      "Classroom geography session using donated globes and learning kits",
  },
  {
    id: "arch-15",
    img: "/media/africa-crate-supply.jpg",
    width: 1024,
    height: 683,
    category: "Africa Aid",
    branch: "Arusha, Tanzania",
    title: "Seed & Nutrition Supply",
    caption:
      "Field staff carrying seed and nutrition crates to a rural cooperative farm",
  },
  {
    id: "arch-16",
    img: "/media/morrow-founders-group.jpg",
    width: 1344,
    height: 756,
    category: "Elder Care",
    branch: "Boston, MA",
    title: "Trustees Planning Session",
    caption:
      "Morrow trustees and regional directors reviewing annual relief budgets and site plans in Boston",
  },
];

export const MORROW_TRAIL_IMAGES = [
  "/media/morrow-elder-care.jpg",
  "/media/morrow-kenya-school.jpg",
  "/media/africa-water-pump.jpg",
  "/media/morrow-detroit-children-home.jpg",
  "/media/morrow-savannah-elder-walk.jpg",
  "/media/africa-classroom-hands.jpg",
  "/media/morrow-albuquerque-table.jpg",
  "/media/africa-health-nurses.jpg",
];

export const MORROW_LEDGER = {
  metrics: [
    {
      value: "38",
      label: "Clean water boreholes",
      detail: "Kenya & Tanzania",
    },
    {
      value: "140",
      label: "Elder care residents",
      detail: "Zero-cost residential care",
    },
    {
      value: "420",
      label: "Orphanage & youth scholars",
      detail: "Housing, meals & schooling",
    },
    {
      value: "64,200",
      label: "Warm community meals",
      detail: "Served FY 2025–2026",
    },
  ],
  allocation: [
    {
      label: "Direct Care Homes, Water & Schools",
      percent: 91,
      color: "#2c4a3e",
    },
    {
      label: "Field Facilities & Maintenance",
      percent: 6,
      color: "#787670",
    },
    {
      label: "Trust Governance & Audit",
      percent: 3,
      color: "#d4d2cb",
    },
  ],
};
