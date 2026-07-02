export const DEPARTMENTS = [
  {
    slug: "cardiology",
    name: "Cardiology",
    summary: "Comprehensive heart care from prevention to advanced cardiac surgery.",
    overview:
      "Our Cardiology department offers complete heart care including non-invasive diagnostics, interventional cardiology, electrophysiology and cardiac surgery, backed by a 24/7 cath lab and a critical cardiac care unit.",
    diseases: ["Coronary Artery Disease", "Arrhythmia", "Heart Failure", "Valve Disorders"],
    treatments: ["Angioplasty", "Bypass Surgery", "Pacemaker Implant", "Valve Repair"],
  },
  {
    slug: "neurology",
    name: "Neurology",
    summary: "Advanced diagnosis and treatment for brain, spine and nerve disorders.",
    overview:
      "The Neurology and Neurosurgery department combines advanced imaging, neuro-monitoring and minimally invasive surgical techniques to treat complex brain, spine and nerve conditions.",
    diseases: ["Stroke", "Epilepsy", "Parkinson's Disease", "Spinal Disorders"],
    treatments: ["Neuro-endoscopy", "Spine Surgery", "Stroke Thrombolysis", "DBS Therapy"],
  },
  {
    slug: "orthopedics",
    name: "Orthopedics",
    summary: "Joint, bone and sports injury care with advanced rehabilitation.",
    overview:
      "Our Orthopedics team specialises in joint replacement, sports medicine, trauma care and spine surgery, supported by a dedicated physiotherapy and rehabilitation centre.",
    diseases: ["Arthritis", "Sports Injuries", "Fractures", "Spinal Deformities"],
    treatments: ["Knee Replacement", "Hip Replacement", "Arthroscopy", "Fracture Fixation"],
  },
  {
    slug: "pediatrics",
    name: "Pediatrics",
    summary: "Specialised, child-friendly care from birth through adolescence.",
    overview:
      "From newborn care to adolescent health, our Pediatrics department provides compassionate, evidence-based care in a child-friendly environment with a dedicated NICU and PICU.",
    diseases: ["Neonatal Conditions", "Childhood Asthma", "Growth Disorders", "Infections"],
    treatments: ["NICU Care", "Vaccination Programs", "Pediatric Surgery", "Growth Monitoring"],
  },
  {
    slug: "oncology",
    name: "Oncology",
    summary: "Multidisciplinary cancer care with the latest treatment protocols.",
    overview:
      "Our Oncology centre brings together medical, surgical and radiation oncology for personalised, evidence-based cancer treatment plans and survivorship support.",
    diseases: ["Breast Cancer", "Lung Cancer", "Blood Cancers", "GI Cancers"],
    treatments: ["Chemotherapy", "Radiation Therapy", "Surgical Oncology", "Immunotherapy"],
  },
  {
    slug: "gastroenterology",
    name: "Gastroenterology",
    summary: "Complete digestive health care from diagnosis to advanced endoscopy.",
    overview:
      "Our Gastroenterology department provides diagnostic and therapeutic endoscopy, liver disease management and minimally invasive GI surgery for complete digestive health.",
    diseases: ["Liver Disease", "IBD", "GERD", "Gallstones"],
    treatments: ["Endoscopy", "Colonoscopy", "ERCP", "Laparoscopic GI Surgery"],
  },
];

export const DOCTORS = [
  {
    slug: "dr-aanya-sharma",
    name: "Dr. Aanya Sharma",
    spec: "Senior Cardiologist",
    department: "cardiology",
    exp: "18 yrs",
    languages: ["English", "Hindi"],
    education: "MBBS, MD (Cardiology), DM (Interventional Cardiology)",
    awards: ["Best Cardiologist Award – Rajasthan Medical Council, 2021"],
    timings: "Mon–Sat, 10:00 AM – 4:00 PM",
  },
  {
    slug: "dr-rohan-mehta",
    name: "Dr. Rohan Mehta",
    spec: "Neurosurgeon",
    department: "neurology",
    exp: "15 yrs",
    languages: ["English", "Hindi"],
    education: "MBBS, MS, MCh (Neurosurgery)",
    awards: ["Fellowship in Minimally Invasive Spine Surgery, Germany"],
    timings: "Mon–Fri, 11:00 AM – 5:00 PM",
  },
  {
    slug: "dr-kavita-singh",
    name: "Dr. Kavita Singh",
    spec: "Oncologist",
    department: "oncology",
    exp: "20 yrs",
    languages: ["English", "Hindi", "Rajasthani"],
    education: "MBBS, MD, DM (Medical Oncology)",
    awards: ["National Cancer Care Excellence Award, 2019"],
    timings: "Tue–Sat, 9:00 AM – 3:00 PM",
  },
  {
    slug: "dr-arjun-verma",
    name: "Dr. Arjun Verma",
    spec: "Orthopedic Surgeon",
    department: "orthopedics",
    exp: "12 yrs",
    languages: ["English", "Hindi"],
    education: "MBBS, MS (Orthopedics), Fellowship in Joint Replacement",
    awards: ["Young Surgeon Award, Indian Orthopedic Association"],
    timings: "Mon–Sat, 12:00 PM – 6:00 PM",
  },
];

export const TREATMENTS = [
  {
    slug: "angioplasty",
    name: "Angioplasty",
    department: "cardiology",
    summary: "Minimally invasive procedure to open blocked coronary arteries.",
  },
  {
    slug: "knee-replacement",
    name: "Knee Replacement",
    department: "orthopedics",
    summary: "Advanced joint replacement surgery for long-term mobility.",
  },
  {
    slug: "neuro-endoscopy",
    name: "Neuro-Endoscopy",
    department: "neurology",
    summary: "Minimally invasive technique for treating brain conditions.",
  },
  {
    slug: "chemotherapy",
    name: "Chemotherapy",
    department: "oncology",
    summary: "Personalised drug-based cancer treatment protocols.",
  },
  {
    slug: "endoscopy",
    name: "Endoscopy",
    department: "gastroenterology",
    summary: "Diagnostic and therapeutic procedure for digestive health.",
  },
  {
    slug: "pediatric-surgery",
    name: "Pediatric Surgery",
    department: "pediatrics",
    summary: "Specialised surgical care for infants, children and adolescents.",
  },
];

export const HEALTH_PACKAGES = [
  { slug: "full-body-checkup", name: "Full Body Checkup", price: "₹3,499", tests: 65 },
  { slug: "cardiac-screening", name: "Cardiac Screening Package", price: "₹4,999", tests: 28 },
  { slug: "womens-wellness", name: "Women's Wellness Package", price: "₹3,999", tests: 42 },
  { slug: "senior-citizen", name: "Senior Citizen Package", price: "₹5,499", tests: 58 },
];

export const BLOGS = [
  {
    slug: "heart-health-tips",
    title: "10 Everyday Habits for a Healthier Heart",
    category: "Cardiology",
    date: "June 12, 2026",
    excerpt:
      "Simple lifestyle changes that significantly reduce your risk of heart disease, recommended by our cardiology team.",
  },
  {
    slug: "understanding-stroke-symptoms",
    title: "Recognising the Early Signs of Stroke",
    category: "Neurology",
    date: "May 28, 2026",
    excerpt:
      "Know the warning signs (FAST method) that can help save a life during a stroke emergency.",
  },
  {
    slug: "joint-pain-causes",
    title: "Common Causes of Joint Pain and When to See a Doctor",
    category: "Orthopedics",
    date: "May 10, 2026",
    excerpt:
      "Understanding when joint pain is a normal part of ageing versus a sign of something more serious.",
  },
];
