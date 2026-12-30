// ============================================================
//  BLOG REGISTRY — DR SAWHNEY’S MY DENTIST Kanpur
//  Add new entries here. Newest date = shown first automatically.
//  Each entry maps to a file in src/data/blogs/<slug>.ts
//  (registered in loader.ts so its content loads on demand)
// ============================================================

export interface BlogMeta {
  slug: string; // URL: /blog/<slug>
  title: string;
  excerpt: string; // 1–2 sentences shown on card
  date: string; // ISO 8601 — "2025-06-15"
  featuredImage: string; // path relative to /public — e.g. "/images/blogs/root-canal.jpg"
  alt: string; // image alt text (SEO + a11y)
  author?: string; // defaults to "Dr. Asheesh K. Sawhny" if omitted
  category?: string; // e.g. "Dental Tips", "Treatments", "Oral Health"
  seoTitle?: string; // optional <title> override (site suffix is appended); falls back to title
  metaDescription?: string; // optional meta description override; falls back to excerpt
  schemaType?: "Article" | "BlogPosting"; // JSON-LD @type for the post; omit to keep the default "Article"
  updated?: string; // ISO date of the last substantive edit
  keywords?: string[]; // optional SEO keywords; emitted in BlogPosting JSON-LD and not shown on the page
  imagePosition?: string; // CSS object-position override for the card thumbnail, e.g. "50% 8%" — use only when the default center crop hides a face; omit to keep default centering
}

// ----------------------------------------------------------------
// ADD NEW BLOGS ANYWHERE IN THIS ARRAY — order here doesn't matter.
// The listing page always sorts by `date` descending automatically,
// so the newest post appears first on /blog without any reordering.
// ----------------------------------------------------------------
export const blogRegistry: BlogMeta[] = [
  {
    slug: "dental-implant-vs-dental-bridge-kanpur",
    title: "Dental Implant vs Dental Bridge in Kanpur: Which Is Better for Replacing a Missing Tooth?",
    excerpt: "Compare a dental implant and a bridge for a missing tooth: healthy neighbouring teeth, bone, healing time, upkeep, risks and cost factors.",
    seoTitle: "Dental Implant vs Bridge in Kanpur",
    metaDescription: "Dental implant vs dental bridge in Kanpur: compare the effect on healthy teeth, bone, healing time and upkeep before your visit in Kakadeo.",
    date: "2026-12-25",
    featuredImage: "/images/blogs/dental-implant-vs-dental-bridge-kanpur.webp",
    alt: "Illustration of a single dental implant with its abutment and crown in a lower jaw",
    author: "Dr. Asheesh K. Sawhny",
    category: "Treatments",
    schemaType: "BlogPosting",
    keywords: ["dental implant vs dental bridge in Kanpur", "implant or bridge for missing tooth", "dental bridge in Kanpur", "single tooth replacement Kanpur", "implant vs bridge cost", "fixed tooth replacement", "dental implant in Kakadeo", "bridge for missing molar", "implant-supported bridge", "missing tooth treatment Kanpur"],
  },
  {
    slug: "oral-cancer-symptoms-early-signs-screening-kanpur",
    title: "Oral Cancer Symptoms in India: Early Warning Signs, Tobacco Risks & Screening in Kanpur",
    excerpt:
      "Learn the early signs of oral cancer, why a mouth ulcer that will not heal needs checking, how tobacco and supari raise the risk, and what a dental screening in Kanpur involves.",
    seoTitle: "Oral Cancer Symptoms & Screening",
    metaDescription:
      "Mouth ulcer not healing for two weeks? Learn early oral cancer symptoms, tobacco risks and what a dental screening visit in Kanpur involves.",
    date: "2026-12-20",
    featuredImage: "/images/blogs/oral-cancer-symptoms-screening-kanpur-dental-examination.webp",
    alt: "Close-up of a person lifting their upper lip with a finger to show red, inflamed gums, a reminder to check the mouth for changes",
    imagePosition: "50% 60%",
    author: "Dr. Asheesh K. Sawhny",
    category: "Oral Health",
    schemaType: "BlogPosting",
    keywords: [
      "oral cancer symptoms",
      "mouth cancer symptoms in India",
      "early signs of oral cancer",
      "mouth ulcer not healing",
      "tobacco effects on oral health",
      "oral cancer screening in Kanpur",
      "gutka and oral cancer",
      "white patch in mouth",
      "dentist in Kanpur",
    ],
  },
  {
    slug: "hollywood-smile-makeover-india-cost-veneers-aligners-guide",
    title: "Hollywood Smile Makeover in India: Cost, Veneers, Teeth Whitening & Clear Aligners – Complete Guide",
    excerpt:
      "What a Hollywood smile makeover includes, how veneers, teeth whitening and clear aligners differ, what affects the cost in India, and what a good quote should contain.",
    seoTitle: "Hollywood Smile Makeover Cost in India",
    metaDescription:
      "Hollywood smile makeover in India: how veneers, whitening and clear aligners are planned, what affects cost, and what to ask a Kanpur cosmetic dentist.",
    date: "2026-12-16",
    featuredImage: "/images/blogs/hollywood-smile-makeover-india-cost-guide-kanpur.webp",
    alt: "Smiling man with bright, even teeth, an example of a Hollywood smile makeover result",
    author: "Dr. Asheesh K. Sawhny",
    category: "Treatments",
    schemaType: "BlogPosting",
    keywords: [
      "Hollywood smile makeover",
      "smile makeover cost in India",
      "dental veneers in India",
      "clear aligners treatment cost",
      "teeth whitening",
      "porcelain vs composite veneers",
      "smile makeover in Kanpur",
      "cosmetic dentist in Kanpur",
    ],
  },
  {
    slug: "best-dental-specialist-in-kanpur",
    title: "Best Dentist in Kanpur: How to Choose the Right Dental Specialist for Your Smile",
    excerpt:
      "How to choose a dental specialist in Kanpur: compare qualifications, match root canal, implant and braces needs to the right doctor, and know what to ask. A guide from Dr. Sawhney's My Dentist, Kakadeo.",
    seoTitle: "Best Dentist in Kanpur: Find a Specialist",
    metaDescription:
      "Looking for the best dentist in Kanpur? Learn how to compare dental specialists, check qualifications and match treatments to the right doctor in Kakadeo.",
    date: "2026-12-12",
    featuredImage: "/images/blogs/best-dental-specialist-in-kanpur-my-dentist-clinic-kakadeo.webp",
    alt: "Treatment room with dental chair and overhead light at Dr. Sawhney's My Dentist, a dental clinic in Kakadeo, Kanpur",
    author: "Dr. Asheesh K. Sawhny",
    category: "Dental Tips",
    schemaType: "BlogPosting",
    keywords: [
      "best dentist in Kanpur",
      "best dental clinic in Kanpur",
      "dentist in Kanpur",
      "best dental doctor in Kanpur",
      "dental specialist in Kanpur",
      "dentist near me",
      "dental clinic near me",
      "experienced dentist in Kanpur",
      "MDS dentist in Kanpur",
      "family dentist in Kanpur",
      "best root canal treatment in Kanpur",
      "dental implants in Kanpur",
      "best orthodontist in Kanpur",
      "Invisalign in Kanpur",
      "braces treatment in Kanpur",
      "smile makeover in Kanpur",
      "teeth whitening in Kanpur",
      "dentist in Kakadeo",
      "dentist in Naveen Nagar",
      "dentist near Pandu Nagar",
      "dentist near Sharda Nagar",
      "dentist near Swaroop Nagar",
      "dentist in Kanpur Uttar Pradesh",
    ],
  },
  {
    slug: "dentist-for-diabetic-patients-kanpur-specialized-dental-care-kakadeo",
    title: "Dentist for Diabetic Patients in Kanpur — Specialized Dental Care at Kakadeo",
    excerpt:
      "How does diabetes affect teeth and gums, and is dental treatment safe? See what the American Diabetes Association, NIDCR and NHS say, with precautions and care tips from Dr. Sawhney's My Dentist, Kakadeo.",
    seoTitle: "Best Dentist in Kanpur: Diabetes Care",
    metaDescription:
      "Looking for the best dentist in Kanpur for diabetes? Learn how diabetes affects gums and teeth, safe treatment precautions and care in Kakadeo.",
    date: "2026-12-07",
    featuredImage: "/images/blogs/dentist-for-diabetic-patients-kanpur-specialized-dental-care-kakadeo.webp",
    alt: "Hands holding a blood glucose test strip beside a glucose meter, illustrating diabetes monitoring ahead of dental care in Kakadeo, Kanpur",
    author: "Dr. Asheesh K. Sawhny",
    category: "Oral Health",
    schemaType: "BlogPosting",
    keywords: [
      "best dentist in Kanpur",
      "dentist for diabetic patients in Kanpur",
      "dental clinic in Kanpur",
      "best dental clinic in Kanpur",
      "dentist in Kakadeo Kanpur",
      "dental clinic in Kakadeo",
      "dental care for diabetic patients",
      "diabetes dental treatment in Kanpur",
      "diabetic dentist near me",
      "gum disease treatment in Kanpur",
      "periodontal treatment in Kanpur",
      "dental checkup for diabetic patients",
      "tooth infection treatment in Kanpur",
      "bleeding gums treatment in Kanpur",
      "oral health and diabetes",
    ],
  },
  {
    slug: "dentist-for-pregnant-women-kanpur-safe-dental-care-kakadeo",
    title: "Dentist for Pregnant Women in Kanpur — Safe Dental Care at Kakadeo",
    excerpt:
      "Is dental treatment safe during pregnancy? See what the ADA, ACOG and NHS say about cleaning, X-rays, anaesthesia and toothache, with trimester tips from Dr. Sawhney's My Dentist, Kakadeo.",
    seoTitle: "Dentist for Pregnant Women in Kanpur",
    metaDescription:
      "Looking for a dentist for pregnant women in Kanpur? Learn which dental care is safe in pregnancy, trimester tips and when to see a dentist in Kakadeo.",
    date: "2026-12-02",
    featuredImage: "/images/blogs/dentist-for-pregnant-women-kanpur-safe-dental-care-kakadeo.webp",
    alt: "Dentist in mask and gloves examining the teeth of a pregnant woman seated in a dental chair, showing safe dental care during pregnancy",
    author: "Dr. Asheesh K. Sawhny",
    category: "Pregnancy Care",
    schemaType: "BlogPosting",
    keywords: [
      "dentist for pregnant women in Kanpur",
      "pregnancy dental care in Kanpur",
      "safe dental treatment during pregnancy",
      "dental clinic in Kakadeo Kanpur",
      "best dentist in Kanpur",
      "dentist in Kakadeo",
      "dental checkup during pregnancy",
      "pregnancy dentist near me",
      "is dental treatment safe during pregnancy",
      "dental cleaning during pregnancy",
      "toothache during pregnancy",
      "gum bleeding during pregnancy",
      "pregnancy gingivitis treatment",
      "root canal during pregnancy",
      "dental X-ray during pregnancy",
      "second trimester dental treatment",
      "oral health during pregnancy",
    ],
  },
  {
    slug: "how-to-choose-best-dentist-in-kanpur",
    title: "Best Dentist in Kanpur – How to Choose the Right Dental Clinic?",
    excerpt:
      "How to choose a dentist in Kanpur: check qualifications, experience, hygiene and costs, compare treatments, and know what to ask. A practical guide from Dr. Sawhney's My Dentist, Kakadeo.",
    seoTitle: "Best Dentist in Kanpur: How to Choose",
    metaDescription:
      "Looking for the best dentist in Kanpur? Learn how to check qualifications, hygiene, technology and costs, and what to expect at a Kakadeo dental clinic.",
    date: "2026-11-28",
    featuredImage: "/images/blogs/dentist-with-dental-operating-microscope-kanpur.webp",
    alt: "Dentist standing beside a dental operating microscope at Dr. Sawhney's My Dentist, a dental clinic in Kakadeo, Kanpur",
    author: "Dr. Asheesh K. Sawhny",
    category: "Dental Tips",
    schemaType: "BlogPosting",
    keywords: [
      "best dentist in Kanpur",
      "best dental clinic in Kanpur",
      "dentist in Kanpur",
      "dentist near me",
      "dental clinic near me",
      "dentist in Kakadeo Kanpur",
      "dentist in Naveen Nagar",
      "how to choose a dentist",
    ],
  },
  {
    slug: "electric-vs-manual-toothbrushes",
    title: "Electric vs. Manual Toothbrushes: Which Is Better for Your Teeth?",
    excerpt:
      "Electric or manual toothbrush? See what Cochrane, the ADA and the NHS say about plaque, gum health, braces, children and cost, and how to choose the right brush.",
    seoTitle: "Electric vs Manual Toothbrush Guide",
    metaDescription:
      "Electric or manual toothbrush? See what Cochrane, ADA and NHS say about plaque, gum health, braces, kids and cost, and how to choose the right brush.",
    date: "2026-11-26",
    featuredImage: "/images/blogs/electric-vs-manual-toothbrushes.webp",
    alt: "A manual toothbrush and an electric toothbrush held side by side for comparison against a white tiled wall",
    author: "Dr. Asheesh K. Sawhny",
    category: "Dental Tips",
    schemaType: "BlogPosting",
    keywords: [
      "electric vs manual toothbrush",
      "electric toothbrush vs manual toothbrush",
      "which toothbrush is better",
      "best toothbrush for teeth",
      "electric toothbrush benefits",
      "best toothbrush for gum health",
      "how often to change toothbrush",
      "dentist in Kanpur",
    ],
  },
  {
    slug: "early-cavity-detection-kanpur-dentist",
    title: "Can Dentists Detect Cavities Before Tooth Pain? The Future of Early Cavity Detection in 2026",
    excerpt:
      "Cavities are often painless in the early stages. Learn how dentists use examination and digital X-rays for early cavity detection, where AI-assisted tools help and fall short, and why early diagnosis matters.",
    seoTitle: "Early Cavity Detection in Kanpur 2026",
    metaDescription:
      "Can dentists detect cavities before tooth pain? Learn how check-ups, digital X-rays and AI-assisted tools spot early decay and why it matters.",
    date: "2026-11-09",
    featuredImage: "/images/blogs/early-cavity-detection-kanpur-dentist-digital-xray.webp",
    alt: "Dentist in blue gloves pointing at a digital dental X-ray on a tablet to review for early signs of tooth decay with a patient at Dr Sawhney's My Dentist, Kanpur",
    author: "Dr. Asheesh K. Sawhny",
    category: "Dental Tips",
    schemaType: "BlogPosting",
    keywords: [
      "best dentist in Kanpur",
      "dental cavity treatment in Kanpur",
      "tooth decay treatment in Kanpur",
      "dental clinic in Kanpur",
      "dentist near me",
      "early cavity detection",
      "dental checkup in Kanpur",
      "painless dental treatment in Kanpur",
    ],
  },
  {
    slug: "clear-aligners-vs-traditional-braces-kanpur",
    title: "Clear Aligners vs Traditional Braces in Kanpur: Which Is Right for Your Teeth?",
    excerpt:
      "Clear aligners or traditional braces? A specialist-written 2026 comparison of benefits, limitations, treatment time, upkeep and which conditions may need braces, from Dr Sawhney's My Dentist, Kanpur.",
    seoTitle: "Clear Aligners vs Braces in Kanpur",
    metaDescription:
      "Clear aligners vs braces in Kanpur: compare suitability, daily wear, comfort, cleaning and cost factors with an MDS orthodontist in Kakadeo.",
    date: "2026-12-30",
    featuredImage: "/images/blogs/clear-aligners-vs-traditional-braces-kanpur.webp",
    alt: "Clear aligner tray held beside a smile with traditional metal braces, comparing clear aligners and braces at Dr Sawhney's My Dentist, Kakadeo, Kanpur",
    author: "Dr. Karuna Singh Sawhny",
    category: "Treatments",
    schemaType: "BlogPosting",
    keywords: [
      "best dentist in Kanpur",
      "best orthodontist in Kanpur",
      "clear aligners vs braces in Kanpur",
      "clear aligners in Kanpur",
      "Invisalign vs braces",
      "braces for adults",
      "ceramic braces vs aligners",
      "Invisalign dentist in Kanpur",
      "braces treatment in Kanpur",
      "invisible braces in Kanpur",
      "dental clinic in Kanpur",
      "orthodontic treatment in Kanpur",
    ],
  },
  {
    slug: "orthodontic-check-up-camp-kanpur-school-invisalign-open-day",
    title: "Free School Orthodontic Camp & Invisalign Open Day in Kanpur: COMFEST x My Dentist",
    excerpt:
      "A look inside our free school orthodontic camp and Invisalign Open Day in Kanpur on 18 October 2026, led by Dr. Karuna Singh Sawhny, plus why early orthodontic screening matters.",
    seoTitle: "Free School Orthodontic Camp in Kanpur | My Dentist x COMFEST",
    metaDescription:
      "Inside our free school orthodontic camp and Invisalign Open Day in Kanpur with Dr. Karuna Singh Sawhny, and why early orthodontic screening matters.",
    date: "2026-10-30",
    featuredImage: "/images/blogs/orthodontic-check-up-camp-kanpur-school-invisalign-open-day-dr-karuna-sawhny-at-school-camp.webp",
    alt: "Dr. Karuna Singh Sawhny, orthodontist, beside the My Dentist Scan Your Smile Digitally banner at the school orthodontic camp in Kanpur",
    author: "Dr. Karuna Singh Sawhny",
    category: "Community",
    imagePosition: "50% 25%",
  },
  {
    slug: "sleep-apnea-jaw-dental-health",
    title: "Sleep Apnea and Your Jaw: Dental Signs, Causes, and Treatment Options",
    excerpt:
      "How jaw position and airway shape relate to obstructive sleep apnea, which dental signs may be worth mentioning to a doctor, and why diagnosis needs a sleep test.",
    seoTitle: "Sleep Apnea and Your Jaw: Dental Signs and Treatment Options",
    metaDescription:
      "How jaw position and airway shape relate to obstructive sleep apnea, which dental signs to notice, and why diagnosis needs a sleep test.",
    date: "2026-10-26",
    featuredImage: "/images/blogs/sleep-apnea-and-jaw-snoring-partner-bedroom.webp",
    alt: "Woman covering her ears with a pillow while her partner sleeps with his mouth open and snores",
    author: "Dr. Karuna Singh Sawhny",
    category: "Oral Health",
  },
  {
    slug: "best-foods-for-healthy-teeth",
    title: "Best Foods for Healthy Teeth: A Dentist's Guide to Strong Teeth and Gums",
    excerpt:
      "Which foods protect teeth and gums? A dentist's guide to calcium-rich foods, crunchy fruit, water, sugar timing and enamel-safe habits, with practical Indian examples.",
    seoTitle: "Best Foods for Healthy Teeth and Gums: A Dentist's Guide",
    metaDescription:
      "Which foods protect teeth and gums? A Kanpur dentist explains calcium-rich foods, crunchy fruit, water, sugar timing and enamel-safe habits.",
    date: "2026-10-26",
    featuredImage: "/images/blogs/foods-for-healthy-teeth-tooth-friendly-vs-sugary-foods.webp",
    alt: "Tooth-friendly foods such as yoghurt, cheese, almonds, carrots, broccoli and strawberries beside sugary foods and drinks that raise the risk of tooth decay",
    author: "Dr. Asheesh K. Sawhny",
    category: "Dental Tips",
  },
  {
    slug: "wedding-smile-dental-treatment-kanpur",
    title: "Wedding or Special Event Coming Up? Get Your Picture-Perfect Smile Ready in Kanpur",
    excerpt:
      "Planning a wedding or special event in Kanpur? Here's your complete pre-wedding dental guide — teeth whitening, composite bonding, clear aligners and smile makeovers, explained by specialists.",
    date: "2026-10-17",
    featuredImage: "/images/blogs/wedding-smile-dental-treatment-kanpur.webp",
    alt: "Indian bride in bridal lehenga smiling confidently — pre-wedding smile makeover at Dr Sawhney's My Dentist, Kakadeo, Kanpur",
    author: "Dr. Karuna Singh Sawhny",
    category: "Treatments",
    imagePosition: "50% 20%",
  },
  {
    slug: "digital-smile-design-kanpur",
    title: "Digital Smile Design in Kanpur: How Modern Technology Plans Your Smile",
    excerpt:
      "Digital Smile Design lets you see a preview of your proposed smile before treatment begins. Here's how it works at Dr Sawhney's My Dentist, and which treatments it can help plan.",
    date: "2026-10-07",
    featuredImage: "/images/blogs/digital-smile-design-kanpur.webp",
    alt: "Close-up of a woman's smiling teeth with a dental mirror and explorer tool held near her mouth",
    author: "Dr. Asheesh K. Sawhny",
    category: "Dental Technology",
  },
  {
    slug: "cerec-crowns-kanpur-same-day-dental-crowns",
    title: "CEREC Crowns in Kanpur: How You Can Get Dental Crowns in One Visit",
    excerpt:
      "Same-day CEREC crowns use digital scanning, in-house milling and ceramic finishing to complete a dental crown in one visit. Here's how it works at Dr Sawhney's My Dentist.",
    date: "2026-10-06",
    featuredImage: "/images/blogs/cerec-crowns-kanpur-same-day-dental-crowns.webp",
    alt: "CEREC milling machine fabricating a dental crown, with text reading 'We make crowns in 1 hour with CEREC'",
    author: "Dr. Asheesh K. Sawhny",
    category: "Dental Technology",
  },
  {
    slug: "laser-dentistry-kanpur-novolase-gold",
    title: "Laser Dentistry in Kanpur: How NovoLase Gold Is Used at Dr Sawhney's My Dentist",
    excerpt:
      "A plain-language guide to laser dentistry in Kanpur: what a dental laser is, where NovoLase Gold is used at Dr Sawhney's My Dentist, and what it can and cannot do.",
    date: "2026-10-05",
    featuredImage: "/images/blogs/laser-dentistry-kanpur-novolase-gold.webp",
    alt: "NovoLase Gold dual-wavelength dental laser used at Dr Sawhney's My Dentist, Kakadeo, Kanpur",
    author: "Dr. Karuna Singh Sawhny",
    category: "Dental Technology",
  },
  {
    slug: "best-dental-clinic-in-kanpur-choosing-right-specialist",
    title: "Best Dental Clinic in Kanpur: Matching the Right Specialist to Your Smile",
    excerpt:
      "Choosing a dental clinic in Kanpur is easier when you start with your problem. Learn how specialist care, modern technology and preventive habits fit together, and what to ask before your first visit.",
    date: "2026-09-25",
    featuredImage: "/images/blogs/best-dental-clinic-in-kanpur-choosing-right-specialist.webp",
    alt: "Dentist seated in a treatment room with CEREC Primemill and digital scanner at Dr Sawhney's My Dentist, dental clinic in Kakadeo, Kanpur",
    author: "Dr. Asheesh K. Sawhny",
    category: "Dental Tips",
  },
  {
    slug: "preventive-dental-care-oral-hygiene-kanpur",
    title: "Preventive Dental Care in Kanpur: The Complete Oral Hygiene Guide for Every Age",
    excerpt:
      "A specialist-written guide to preventing cavities, gum disease and dental problems — daily oral hygiene habits, when to get a check-up, and expert tips from Dr Sawhney's My Dentist, Kakadeo.",
    date: "2026-09-15",
    featuredImage: "/images/blogs/preventive-dental-care-oral-hygiene-kanpur.webp",
    alt: "Close-up of correct tooth brushing technique — preventive dental care and oral hygiene guide by Dr Sawhney's My Dentist, Kakadeo, Kanpur",
    author: "Dr. Asheesh K. Sawhny",
    category: "Dental Tips",
  },
  {
    slug: "family-kids-dentistry-kanpur",
    title: "Family & Kids Dentistry in Kanpur: A Parent's Guide to Your Child's Dental Health",
    excerpt:
      "A parent's guide to children's dental care in Kanpur — first visits, cavity prevention, sealants and choosing the right family dentist, from MDS specialists at Kakadeo.",
    date: "2026-09-16",
    featuredImage: "/images/blogs/family-kids-dentistry-kanpur.webp",
    alt: "Child smiling during a comfortable dental checkup — kids and family dentistry at Dr Sawhney's My Dentist, Kakadeo, Kanpur",
    author: "Dr. Karuna Singh Sawhny",
    category: "Dental Tips",
  },
  {
    slug: "dental-implants-vs-dentures-kanpur",
    title: "Dental Implants vs Dentures in Kanpur: Which Is Better for Missing Teeth?",
    excerpt:
      "Comparing dental implants vs dentures in Kanpur? Get a clear, specialist-written comparison of cost, durability, comfort and suitability before you decide.",
    date: "2026-09-06",
    featuredImage: "/images/blogs/dental-implants-vs-dentures-kanpur.webp",
    alt: "Comparison of dental implants and dentures for missing teeth treatment at Dr Sawhney's My Dentist, Kakadeo, Kanpur",
    author: "Dr. Asheesh K. Sawhny",
    category: "Treatments",
  },
  {
    slug: "best-endodontist-implantologist-kanpur-dr-asheesh-sawhny",
    title: "Best Endodontist & Implantologist in Kanpur – Dr. Asheesh Sawhny",
    excerpt:
      "Looking for the best endodontist or implantologist in Kanpur? Read this specialist-written guide to root canal treatment and dental implants at Dr Sawhney's My Dentist, Kakadeo.",
    date: "2026-08-31",
    featuredImage:
      "/images/blogs/dr-asheesh-sawhny-hero.jpg",
    alt: "Dr. Asheesh Sawhny – Endodontist and Implantologist in Kanpur",
    author: "Dr. Asheesh K. Sawhny",
    category: "Treatments",
  },
  {
    slug: "best-dentist-in-kanpur",
    title: "Best Dentist in Kanpur: The Complete 2026 Guide to Choosing the Right Dental Clinic",
    excerpt:
      "Looking for the best dentist in Kanpur? Dr Sawhney’s My Dentist, Kanpur offers painless RCT, implants, braces & smile makeovers. MDS specialists. Book today.",
    date: "2026-10-18",
    featuredImage: "/images/blogs/best-dentist-in-kanpur.webp",
    alt: "My Dentist — Multi Super Speciality Dental Clinic signboard at Swaroop Nagar and Kakadeo, Kanpur",
    author: "Dr. Asheesh K. Sawhny",
    category: "Dental Tips",
    imagePosition: "50% 75%",
  },
  {
    slug: "root-canal-treatment-kanpur",
    title:
      "Root Canal Treatment in Kanpur: The Complete 2026 Guide to Cost, Pain, and Recovery",
    excerpt:
      "Thinking about a root canal in Kanpur? Here is an honest, specialist-written guide to real costs, whether it actually hurts, and how to recover fast — from an MDS Endodontist.",
    date: "2026-08-03",
    featuredImage: "/images/blogs/root-canal-treatment-kanpur.webp",
    alt: "MDS Endodontist Dr. Asheesh K. Sawhny performing painless root canal treatment using rotary endodontics at Dr Sawhney’s My Dentist, Kakadeo, Kanpur",
    author: "Dr. Asheesh K. Sawhny",
    category: "Treatments",
  },
  {
    slug: "best-orthodontist-invisalign-provider-kanpur",
    title: "Best Orthodontist and Invisalign Provider in Kanpur – Dr. Karuna Sawhny",
    excerpt:
      "Weighing up braces or Invisalign in Kanpur? Here's an honest, specialist-written guide to choosing the right orthodontist — from an MDS Orthodontist and certified Invisalign provider.",
    date: "2026-08-16",
    featuredImage: "/images/blogs/best-orthodontist-invisalign-provider-kanpur.webp",
    alt: "Dr. Karuna Singh Sawhny, MDS Orthodontist and Invisalign Provider at Dr Sawhney’s My Dentist, Kakadeo, Kanpur",
    author: "Dr. Karuna Singh Sawhny",
    category: "Treatments",
  },
];

// Sorted newest-first — used by the listing page so future posts
// (added above) automatically appear in the right order.
export const sortedBlogs = [...blogRegistry].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);
