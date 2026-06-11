export const schemes = [
  {
    id: "pm-scholarship",
    name: "PM Scholarship Scheme",
    minAge: 18,
    maxAge: 25,
    maxIncome: 800000,
    category: ["OBC", "SC", "ST"],
    occupation: ["Student"],
    states: ["All India"],
    gender: ["All"],
    documents: ["Aadhaar", "Income Certificate", "Caste Certificate"],
    link: "https://scholarships.gov.in",
    description: "Merit-cum-means scholarship for students from reserved categories pursuing higher education.",
    benefits: ["Tuition fee reimbursement", "Annual maintenance allowance"],
  },
  {
    id: "pm-kisan",
    name: "PM Kisan Samman Nidhi",
    minAge: 18,
    maxAge: 80,
    maxIncome: 500000,
    category: ["General", "OBC", "SC", "ST"],
    occupation: ["Farmer"],
    states: ["All India"],
    gender: ["All"],
    documents: ["Aadhaar", "Land Records", "Bank Account"],
    link: "https://pmkisan.gov.in",
    description: "Direct income support of ₹6,000/year in three installments to eligible farmer families.",
    benefits: ["₹2,000 every 4 months", "Direct bank transfer"],
  },
  {
    id: "pm-awas",
    name: "Pradhan Mantri Awas Yojana",
    minAge: 18,
    maxAge: 70,
    maxIncome: 300000,
    category: ["General", "OBC", "SC", "ST", "EWS"],
    occupation: ["Worker", "Farmer", "Business", "Unemployed"],
    states: ["All India"],
    gender: ["All"],
    documents: ["Aadhaar", "Income Certificate", "Property Documents"],
    link: "https://pmaymis.gov.in",
    description: "Affordable housing scheme providing credit-linked subsidy for home construction or purchase.",
    benefits: ["Interest subsidy up to ₹2.67 lakh", "Affordable housing in urban/rural areas"],
  },
  {
    id: "ayushman-bharat",
    name: "Ayushman Bharat – PM-JAY",
    minAge: 0,
    maxAge: 100,
    maxIncome: 250000,
    category: ["General", "OBC", "SC", "ST", "EWS"],
    occupation: ["Worker", "Farmer", "Unemployed", "Student"],
    states: ["All India"],
    gender: ["All"],
    documents: ["Aadhaar", "Ration Card"],
    link: "https://pmjay.gov.in",
    description: "Health insurance cover of ₹5 lakh per family per year for secondary and tertiary care.",
    benefits: ["₹5 lakh health cover", "Cashless treatment at empaneled hospitals"],
  },
  {
    id: "stand-up-india",
    name: "Stand Up India Scheme",
    minAge: 18,
    maxAge: 65,
    maxIncome: 1500000,
    category: ["SC", "ST", "Women"],
    occupation: ["Business", "Entrepreneur"],
    states: ["All India"],
    gender: ["Female", "All"],
    documents: ["Aadhaar", "PAN", "Business Plan"],
    link: "https://www.standupmitra.in",
    description: "Bank loans between ₹10 lakh and ₹1 crore for SC/ST and women entrepreneurs.",
    benefits: ["Composite loan for greenfield enterprises", "Handholding support"],
  },
  {
    id: "mudra-yojana",
    name: "PM Mudra Yojana",
    minAge: 18,
    maxAge: 65,
    maxIncome: 1000000,
    category: ["General", "OBC", "SC", "ST"],
    occupation: ["Business", "Entrepreneur"],
    states: ["All India"],
    gender: ["All"],
    documents: ["Aadhaar", "PAN", "Business Proof"],
    link: "https://www.mudra.org.in",
    description: "Collateral-free loans up to ₹10 lakh for micro and small business enterprises.",
    benefits: ["Shishu, Kishore, Tarun loan categories", "No collateral required"],
  },
  {
    id: "nsp-sc",
    name: "Post Matric Scholarship for SC",
    minAge: 15,
    maxAge: 30,
    maxIncome: 250000,
    category: ["SC"],
    occupation: ["Student"],
    states: ["All India"],
    gender: ["All"],
    documents: ["Aadhaar", "Caste Certificate", "Income Certificate"],
    link: "https://scholarships.gov.in",
    description: "Financial assistance for SC students pursuing post-matriculation courses.",
    benefits: ["Tuition fees", "Maintenance allowance"],
  },
  {
    id: "beti-bachao",
    name: "Beti Bachao Beti Padhao",
    minAge: 0,
    maxAge: 18,
    maxIncome: 500000,
    category: ["General", "OBC", "SC", "ST"],
    occupation: ["Student"],
    states: ["All India"],
    gender: ["Female"],
    documents: ["Aadhaar", "Birth Certificate"],
    link: "https://wcd.nic.in/bbbp-scheme",
    description: "Scheme to promote education and welfare of the girl child across India.",
    benefits: ["Awareness campaigns", "Sukanya Samriddhi linked benefits"],
  },
  {
    id: "atal-pension",
    name: "Atal Pension Yojana",
    minAge: 18,
    maxAge: 40,
    maxIncome: 200000,
    category: ["General", "OBC", "SC", "ST"],
    occupation: ["Worker", "Unemployed", "Business"],
    states: ["All India"],
    gender: ["All"],
    documents: ["Aadhaar", "Bank Account"],
    link: "https://npscra.nsdl.co.in/apy",
    description: "Guaranteed minimum pension scheme for workers in the unorganized sector.",
    benefits: ["Pension ₹1,000–₹5,000/month after 60", "Government co-contribution"],
  },
  {
    id: "ujjwala",
    name: "PM Ujjwala Yojana",
    minAge: 18,
    maxAge: 80,
    maxIncome: 200000,
    category: ["General", "OBC", "SC", "ST", "EWS"],
    occupation: ["Worker", "Farmer", "Unemployed"],
    states: ["All India"],
    gender: ["Female", "All"],
    documents: ["Aadhaar", "BPL Ration Card"],
    link: "https://www.pmuy.gov.in",
    description: "Free LPG connection to women from BPL households to reduce indoor air pollution.",
    benefits: ["Free LPG connection", "First refill and hotplate subsidy"],
  },
];

export function scoreScheme(user, scheme) {
  let score = 0;
  let maxScore = 6;
  const reasons = [];

  if (user.age >= scheme.minAge && user.age <= scheme.maxAge) {
    score++;
    reasons.push("Age criteria matched");
  } else {
    reasons.push(`Age should be between ${scheme.minAge} and ${scheme.maxAge}`);
  }

  if (user.income <= scheme.maxIncome) {
    score++;
    reasons.push("Income within eligible limit");
  } else {
    reasons.push(`Income exceeds limit of ₹${scheme.maxIncome.toLocaleString("en-IN")}`);
  }

  if (scheme.category.includes(user.category) || scheme.category.includes("Women") && user.gender === "Female") {
    score++;
    reasons.push("Category eligible");
  } else {
    reasons.push("Category not eligible for this scheme");
  }

  if (scheme.occupation.includes(user.occupation)) {
    score++;
    reasons.push("Occupation matched");
  } else {
    reasons.push("Occupation not eligible");
  }

  if (scheme.states.includes("All India") || scheme.states.includes(user.state)) {
    score++;
    reasons.push("State coverage confirmed");
  } else {
    reasons.push(`Scheme not available in ${user.state || "your state"}`);
  }

  if (scheme.gender.includes("All") || scheme.gender.includes(user.gender)) {
    score++;
    reasons.push("Gender criteria matched");
  } else {
    reasons.push("Gender-specific scheme — not applicable");
  }

  return {
    ...scheme,
    score: Math.round((score / maxScore) * 100),
    explanation: reasons,
  };
}

export function checkAllSchemes(user) {
  return schemes
    .map((s) => scoreScheme(user, s))
    .sort((a, b) => b.score - a.score);
}

export function filterSchemes({ q, state, category, occupation }) {
  return schemes.filter((s) => {
    const matchesQuery =
      !q ||
      s.name.toLowerCase().includes(q.toLowerCase()) ||
      s.description.toLowerCase().includes(q.toLowerCase());
    const matchesState =
      !state || s.states.includes("All India") || s.states.includes(state);
    const matchesCategory = !category || s.category.includes(category);
    const matchesOccupation = !occupation || s.occupation.includes(occupation);
    return matchesQuery && matchesState && matchesCategory && matchesOccupation;
  });
}
