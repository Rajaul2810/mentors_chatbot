import type { WritingQuestion } from "./types";

/**
 * Demo question bank — replace with API later.
 * Covers Academic / Business / Medical / IELTS × Beginner / Intermediate / Advanced.
 * IELTS items include Task 1 (often image) and Task 2 (essay).
 */
export const DEMO_QUESTIONS: WritingQuestion[] = [
  // ——— Academic · Beginner ———
  {
    id: "ac-b-1",
    category: "academic",
    level: "beginner",
    title: "Why libraries still matter",
    prompt:
      "Write a short paragraph explaining why university libraries remain useful even when most resources are online. Give two clear reasons.",
    promptType: "text",
    wordTarget: 120,
    estimatedMinutes: 15,
    tags: ["opinion", "campus"],
  },
  {
    id: "ac-b-2",
    category: "academic",
    level: "beginner",
    title: "Group projects",
    prompt:
      "Describe one advantage and one challenge of working on academic group projects. Suggest one way teams can work better together.",
    promptType: "text",
    wordTarget: 140,
    estimatedMinutes: 15,
    tags: ["collaboration"],
  },
  {
    id: "ac-b-3",
    category: "academic",
    level: "beginner",
    title: "Note-taking habits",
    prompt:
      "Explain your preferred way to take lecture notes and why it helps you remember information.",
    promptType: "text",
    wordTarget: 120,
    estimatedMinutes: 12,
    tags: ["study-skills"],
  },
  {
    id: "ac-b-4",
    category: "academic",
    level: "beginner",
    title: "Online vs classroom learning",
    prompt:
      "Compare online classes and face-to-face classes. Which do you prefer for first-year students, and why?",
    promptType: "text",
    wordTarget: 150,
    estimatedMinutes: 18,
    tags: ["comparison"],
  },
  {
    id: "ac-b-5",
    category: "academic",
    level: "beginner",
    title: "Citing sources simply",
    prompt:
      "In simple language, explain why students must cite sources in essays. Mention plagiarism in one sentence.",
    promptType: "text",
    wordTarget: 120,
    estimatedMinutes: 12,
    tags: ["integrity"],
  },
  {
    id: "ac-b-6",
    category: "academic",
    level: "beginner",
    title: "Campus orientation",
    prompt:
      "Write a welcome note for new students describing three campus places they should visit in their first week.",
    promptType: "text",
    wordTarget: 130,
    estimatedMinutes: 15,
    tags: ["descriptive"],
  },

  // ——— Academic · Intermediate ———
  {
    id: "ac-i-1",
    category: "academic",
    level: "intermediate",
    title: "Research ethics",
    prompt:
      "Discuss why informed consent is essential in research involving human participants. Include one risk of ignoring ethics guidelines.",
    promptType: "text",
    wordTarget: 220,
    estimatedMinutes: 25,
    tags: ["ethics", "research"],
  },
  {
    id: "ac-i-2",
    category: "academic",
    level: "intermediate",
    title: "Peer review value",
    prompt:
      "Explain how peer review improves academic publishing. Address one limitation of the peer-review system.",
    promptType: "text",
    wordTarget: 240,
    estimatedMinutes: 28,
    tags: ["publishing"],
  },
  {
    id: "ac-i-3",
    category: "academic",
    level: "intermediate",
    title: "Open-access journals",
    prompt:
      "Argue for or against making research papers freely available online. Support your view with two reasons.",
    promptType: "text",
    wordTarget: 250,
    estimatedMinutes: 30,
    tags: ["argument"],
  },
  {
    id: "ac-i-4",
    category: "academic",
    level: "intermediate",
    title: "Lab attendance chart",
    prompt:
      "The chart shows weekly lab attendance for two courses. Summarise the main trends and compare the courses in 150–180 words.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
    wordTarget: 180,
    estimatedMinutes: 25,
    tags: ["chart", "summary"],
  },
  {
    id: "ac-i-5",
    category: "academic",
    level: "intermediate",
    title: "Critical reading",
    prompt:
      "Describe three strategies for reading academic articles critically rather than passively.",
    promptType: "text",
    wordTarget: 220,
    estimatedMinutes: 25,
    tags: ["reading"],
  },
  {
    id: "ac-i-6",
    category: "academic",
    level: "intermediate",
    title: "Thesis statement craft",
    prompt:
      "Explain what makes a strong thesis statement. Rewrite this weak thesis into a stronger one: 'Social media is bad for students.'",
    promptType: "text",
    wordTarget: 200,
    estimatedMinutes: 22,
    tags: ["writing-skills"],
  },

  // ——— Academic · Advanced ———
  {
    id: "ac-a-1",
    category: "academic",
    level: "advanced",
    title: "Interdisciplinary research",
    prompt:
      "Evaluate the benefits and tensions of interdisciplinary research in higher education. Propose how departments can collaborate effectively.",
    promptType: "text",
    wordTarget: 350,
    estimatedMinutes: 40,
    tags: ["analysis"],
  },
  {
    id: "ac-a-2",
    category: "academic",
    level: "advanced",
    title: "AI in assessment",
    prompt:
      "Critically assess the use of generative AI in university assessment. Recommend a balanced institutional policy.",
    promptType: "text",
    wordTarget: 380,
    estimatedMinutes: 45,
    tags: ["policy", "AI"],
  },
  {
    id: "ac-a-3",
    category: "academic",
    level: "advanced",
    title: "Enrollment trends figure",
    prompt:
      "The figure compares postgraduate enrollment by field over five years. Analyse the data and discuss possible causes for the largest shifts.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80",
    wordTarget: 300,
    estimatedMinutes: 35,
    tags: ["data", "analysis"],
  },
  {
    id: "ac-a-4",
    category: "academic",
    level: "advanced",
    title: "Academic freedom",
    prompt:
      "Discuss the relationship between academic freedom and social responsibility. Use a contemporary example to support your argument.",
    promptType: "text",
    wordTarget: 360,
    estimatedMinutes: 42,
    tags: ["debate"],
  },
  {
    id: "ac-a-5",
    category: "academic",
    level: "advanced",
    title: "Literature review purpose",
    prompt:
      "Write a concise guide explaining the purpose of a literature review and common mistakes early researchers make.",
    promptType: "text",
    wordTarget: 320,
    estimatedMinutes: 35,
    tags: ["methodology"],
  },
  {
    id: "ac-a-6",
    category: "academic",
    level: "advanced",
    title: "Funding allocation",
    prompt:
      "Universities must choose between funding teaching innovation and high-impact research. Present a nuanced position with counter-arguments.",
    promptType: "text",
    wordTarget: 380,
    estimatedMinutes: 45,
    tags: ["argument"],
  },

  // ——— Business · Beginner ———
  {
    id: "bz-b-1",
    category: "business",
    level: "beginner",
    title: "Polite email follow-up",
    prompt:
      "Write a short professional email following up after a job interview. Thank the interviewer and restate your interest.",
    promptType: "text",
    wordTarget: 100,
    estimatedMinutes: 12,
    tags: ["email"],
  },
  {
    id: "bz-b-2",
    category: "business",
    level: "beginner",
    title: "Meeting agenda note",
    prompt:
      "Draft a brief agenda note for a 30-minute weekly team meeting covering updates, blockers, and next steps.",
    promptType: "text",
    wordTarget: 110,
    estimatedMinutes: 12,
    tags: ["meetings"],
  },
  {
    id: "bz-b-3",
    category: "business",
    level: "beginner",
    title: "Customer apology",
    prompt:
      "Write a polite apology message to a customer about a delayed delivery. Offer one concrete next step.",
    promptType: "text",
    wordTarget: 120,
    estimatedMinutes: 15,
    tags: ["customer-service"],
  },
  {
    id: "bz-b-4",
    category: "business",
    level: "beginner",
    title: "Product intro blurb",
    prompt:
      "Introduce a new note-taking app to small business owners in three short paragraphs: problem, solution, call to action.",
    promptType: "text",
    wordTarget: 140,
    estimatedMinutes: 15,
    tags: ["marketing"],
  },
  {
    id: "bz-b-5",
    category: "business",
    level: "beginner",
    title: "Remote work tip",
    prompt:
      "Share two practical tips for staying productive while working from home. Keep a friendly professional tone.",
    promptType: "text",
    wordTarget: 120,
    estimatedMinutes: 12,
    tags: ["workplace"],
  },
  {
    id: "bz-b-6",
    category: "business",
    level: "beginner",
    title: "Invoice reminder",
    prompt:
      "Write a courteous reminder that an invoice is overdue by seven days. Include payment details as placeholders.",
    promptType: "text",
    wordTarget: 100,
    estimatedMinutes: 10,
    tags: ["finance"],
  },

  // ——— Business · Intermediate ———
  {
    id: "bz-i-1",
    category: "business",
    level: "intermediate",
    title: "Quarterly update memo",
    prompt:
      "Write an internal memo summarising Q3 sales performance, one risk, and two priorities for Q4.",
    promptType: "text",
    wordTarget: 220,
    estimatedMinutes: 25,
    tags: ["memo"],
  },
  {
    id: "bz-i-2",
    category: "business",
    level: "intermediate",
    title: "Sales funnel chart",
    prompt:
      "The chart shows conversion rates across a sales funnel. Describe the largest drop-offs and suggest one improvement.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=900&q=80",
    wordTarget: 200,
    estimatedMinutes: 25,
    tags: ["chart", "sales"],
  },
  {
    id: "bz-i-3",
    category: "business",
    level: "intermediate",
    title: "Vendor comparison",
    prompt:
      "Compare two software vendors for a mid-size company. Recommend one with clear criteria (cost, support, security).",
    promptType: "text",
    wordTarget: 240,
    estimatedMinutes: 28,
    tags: ["decision"],
  },
  {
    id: "bz-i-4",
    category: "business",
    level: "intermediate",
    title: "Change announcement",
    prompt:
      "Announce a hybrid work policy change to employees. Address concerns about fairness and meeting culture.",
    promptType: "text",
    wordTarget: 230,
    estimatedMinutes: 25,
    tags: ["HR"],
  },
  {
    id: "bz-i-5",
    category: "business",
    level: "intermediate",
    title: "Pitch paragraph",
    prompt:
      "Write a one-page pitch (as continuous prose) for a sustainable packaging startup seeking seed funding.",
    promptType: "text",
    wordTarget: 260,
    estimatedMinutes: 30,
    tags: ["startup"],
  },
  {
    id: "bz-i-6",
    category: "business",
    level: "intermediate",
    title: "Performance feedback",
    prompt:
      "Give constructive written feedback to a team member who misses deadlines but produces high-quality work.",
    promptType: "text",
    wordTarget: 200,
    estimatedMinutes: 22,
    tags: ["management"],
  },

  // ——— Business · Advanced ———
  {
    id: "bz-a-1",
    category: "business",
    level: "advanced",
    title: "Market entry brief",
    prompt:
      "Prepare an executive brief recommending whether a SaaS company should enter Southeast Asia. Cover market size, risk, and go-to-market.",
    promptType: "text",
    wordTarget: 380,
    estimatedMinutes: 45,
    tags: ["strategy"],
  },
  {
    id: "bz-a-2",
    category: "business",
    level: "advanced",
    title: "Revenue dashboard",
    prompt:
      "Interpret the revenue and churn dashboard. Identify two insights and propose actions for leadership.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=900&q=80",
    wordTarget: 320,
    estimatedMinutes: 35,
    tags: ["analytics"],
  },
  {
    id: "bz-a-3",
    category: "business",
    level: "advanced",
    title: "Crisis response plan",
    prompt:
      "Draft a public statement outline and internal action plan after a data privacy incident affecting 50,000 users.",
    promptType: "text",
    wordTarget: 360,
    estimatedMinutes: 40,
    tags: ["crisis"],
  },
  {
    id: "bz-a-4",
    category: "business",
    level: "advanced",
    title: "ESG reporting narrative",
    prompt:
      "Write a board-ready narrative linking ESG initiatives to long-term business value without greenwashing.",
    promptType: "text",
    wordTarget: 350,
    estimatedMinutes: 40,
    tags: ["ESG"],
  },
  {
    id: "bz-a-5",
    category: "business",
    level: "advanced",
    title: "M&A culture memo",
    prompt:
      "Advise leadership on preserving culture during an acquisition of a smaller creative agency.",
    promptType: "text",
    wordTarget: 340,
    estimatedMinutes: 38,
    tags: ["M&A"],
  },
  {
    id: "bz-a-6",
    category: "business",
    level: "advanced",
    title: "Pricing strategy essay",
    prompt:
      "Argue for value-based pricing versus cost-plus pricing for a B2B analytics platform. Address objections.",
    promptType: "text",
    wordTarget: 380,
    estimatedMinutes: 45,
    tags: ["pricing"],
  },

  // ——— Medical · Beginner ———
  {
    id: "md-b-1",
    category: "medical",
    level: "beginner",
    title: "Hand hygiene reminder",
    prompt:
      "Write a clear notice for clinic waiting rooms explaining when and how patients should clean their hands.",
    promptType: "text",
    wordTarget: 110,
    estimatedMinutes: 12,
    tags: ["patient-education"],
  },
  {
    id: "md-b-2",
    category: "medical",
    level: "beginner",
    title: "Appointment confirmation",
    prompt:
      "Draft a polite message confirming a patient's clinic appointment, including time, location, and what to bring.",
    promptType: "text",
    wordTarget: 100,
    estimatedMinutes: 10,
    tags: ["admin"],
  },
  {
    id: "md-b-3",
    category: "medical",
    level: "beginner",
    title: "Healthy sleep tips",
    prompt:
      "Explain three simple sleep hygiene tips for adults in plain language suitable for a clinic leaflet.",
    promptType: "text",
    wordTarget: 130,
    estimatedMinutes: 15,
    tags: ["lifestyle"],
  },
  {
    id: "md-b-4",
    category: "medical",
    level: "beginner",
    title: "Medication reminder",
    prompt:
      "Write instructions reminding a patient how to take a twice-daily tablet with food. Include a missed-dose note.",
    promptType: "text",
    wordTarget: 120,
    estimatedMinutes: 12,
    tags: ["pharmacy"],
  },
  {
    id: "md-b-5",
    category: "medical",
    level: "beginner",
    title: "Vaccination FAQ",
    prompt:
      "Answer two common questions about seasonal flu vaccines in calm, reassuring language.",
    promptType: "text",
    wordTarget: 140,
    estimatedMinutes: 15,
    tags: ["public-health"],
  },
  {
    id: "md-b-6",
    category: "medical",
    level: "beginner",
    title: "Clinic directions",
    prompt:
      "Write simple directions from the main hospital entrance to the outpatient radiology department.",
    promptType: "text",
    wordTarget: 100,
    estimatedMinutes: 10,
    tags: ["wayfinding"],
  },

  // ——— Medical · Intermediate ———
  {
    id: "md-i-1",
    category: "medical",
    level: "intermediate",
    title: "Case summary note",
    prompt:
      "Write a structured case summary for a patient presenting with persistent cough: history, findings, plan.",
    promptType: "text",
    wordTarget: 220,
    estimatedMinutes: 25,
    tags: ["clinical"],
  },
  {
    id: "md-i-2",
    category: "medical",
    level: "intermediate",
    title: "Admission trends chart",
    prompt:
      "The chart shows seasonal hospital admissions for respiratory illness. Summarise patterns and implications for staffing.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80",
    wordTarget: 200,
    estimatedMinutes: 25,
    tags: ["chart"],
  },
  {
    id: "md-i-3",
    category: "medical",
    level: "intermediate",
    title: "Referral letter",
    prompt:
      "Compose a professional referral letter from a GP to a cardiologist for a patient with new-onset chest pain.",
    promptType: "text",
    wordTarget: 230,
    estimatedMinutes: 28,
    tags: ["correspondence"],
  },
  {
    id: "md-i-4",
    category: "medical",
    level: "intermediate",
    title: "Consent explanation",
    prompt:
      "Explain informed consent for a minor outpatient procedure in language a non-specialist can understand.",
    promptType: "text",
    wordTarget: 210,
    estimatedMinutes: 22,
    tags: ["ethics"],
  },
  {
    id: "md-i-5",
    category: "medical",
    level: "intermediate",
    title: "Discharge advice",
    prompt:
      "Write discharge advice after appendectomy covering wound care, warning signs, and follow-up timing.",
    promptType: "text",
    wordTarget: 220,
    estimatedMinutes: 25,
    tags: ["patient-care"],
  },
  {
    id: "md-i-6",
    category: "medical",
    level: "intermediate",
    title: "Infection control brief",
    prompt:
      "Brief nursing staff on updated PPE requirements during a respiratory outbreak. Keep it actionable.",
    promptType: "text",
    wordTarget: 200,
    estimatedMinutes: 20,
    tags: ["infection-control"],
  },

  // ——— Medical · Advanced ———
  {
    id: "md-a-1",
    category: "medical",
    level: "advanced",
    title: "Clinical guideline critique",
    prompt:
      "Critically appraise a hypothetical hypertension guideline update. Discuss evidence strength and implementation barriers.",
    promptType: "text",
    wordTarget: 360,
    estimatedMinutes: 42,
    tags: ["guidelines"],
  },
  {
    id: "md-a-2",
    category: "medical",
    level: "advanced",
    title: "Outcome metrics figure",
    prompt:
      "Analyse the outcome metrics dashboard for a diabetes clinic. Recommend two quality-improvement priorities.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=900&q=80",
    wordTarget: 320,
    estimatedMinutes: 35,
    tags: ["QI"],
  },
  {
    id: "md-a-3",
    category: "medical",
    level: "advanced",
    title: "Research abstract",
    prompt:
      "Write a structured abstract (Background, Methods, Results, Conclusion) for a study comparing telemedicine follow-up vs in-person care.",
    promptType: "text",
    wordTarget: 300,
    estimatedMinutes: 35,
    tags: ["research"],
  },
  {
    id: "md-a-4",
    category: "medical",
    level: "advanced",
    title: "Ethics committee memo",
    prompt:
      "Advise an ethics committee on recruiting vulnerable patients into a clinical trial. Balance protection and autonomy.",
    promptType: "text",
    wordTarget: 350,
    estimatedMinutes: 40,
    tags: ["ethics"],
  },
  {
    id: "md-a-5",
    category: "medical",
    level: "advanced",
    title: "Public health response",
    prompt:
      "Outline a written public health response plan for a contaminated water supply affecting a mid-size city.",
    promptType: "text",
    wordTarget: 380,
    estimatedMinutes: 45,
    tags: ["public-health"],
  },
  {
    id: "md-a-6",
    category: "medical",
    level: "advanced",
    title: "Interprofessional handover",
    prompt:
      "Write a high-quality SBAR-style handover for a deteriorating post-operative patient transferring to ICU.",
    promptType: "text",
    wordTarget: 280,
    estimatedMinutes: 30,
    tags: ["handover"],
  },

  // ——— IELTS · Beginner · Task 1 ———
  {
    id: "ie-b-t1-1",
    category: "ielts",
    level: "beginner",
    task: "task1",
    title: "Simple bar chart — hobbies",
    prompt:
      "The bar chart shows how many hours teenagers spend on four hobbies each week. Summarise the information by selecting and reporting the main features.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
    wordTarget: 150,
    estimatedMinutes: 20,
    tags: ["bar-chart"],
  },
  {
    id: "ie-b-t1-2",
    category: "ielts",
    level: "beginner",
    task: "task1",
    title: "Process — making tea",
    prompt:
      "The diagram shows the process of making a cup of tea. Write a report describing the main stages.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=900&q=80",
    wordTarget: 150,
    estimatedMinutes: 20,
    tags: ["process"],
  },
  {
    id: "ie-b-t1-3",
    category: "ielts",
    level: "beginner",
    task: "task1",
    title: "Table — daily routines",
    prompt:
      "The table compares daily routines of students in two countries. Summarise the key differences.",
    promptType: "text",
    wordTarget: 150,
    estimatedMinutes: 20,
    tags: ["table"],
  },

  // ——— IELTS · Beginner · Task 2 ———
  {
    id: "ie-b-t2-1",
    category: "ielts",
    level: "beginner",
    task: "task2",
    title: "Public transport",
    prompt:
      "Some people prefer public transport, while others prefer private cars. Discuss both views and give your own opinion.",
    promptType: "text",
    wordTarget: 250,
    estimatedMinutes: 40,
    tags: ["discuss-both"],
  },
  {
    id: "ie-b-t2-2",
    category: "ielts",
    level: "beginner",
    task: "task2",
    title: "Homework for children",
    prompt:
      "Many parents believe children should have homework every day. Do you agree or disagree? Give reasons.",
    promptType: "text",
    wordTarget: 250,
    estimatedMinutes: 40,
    tags: ["agree-disagree"],
  },
  {
    id: "ie-b-t2-3",
    category: "ielts",
    level: "beginner",
    task: "task2",
    title: "Sports at school",
    prompt:
      "Schools should make sports compulsory for all students. To what extent do you agree or disagree?",
    promptType: "text",
    wordTarget: 250,
    estimatedMinutes: 40,
    tags: ["agree-disagree"],
  },

  // ——— IELTS · Intermediate · Task 1 ———
  {
    id: "ie-i-t1-1",
    category: "ielts",
    level: "intermediate",
    task: "task1",
    title: "Line graph — internet use",
    prompt:
      "The line graph shows internet usage in three age groups from 2005 to 2020. Summarise the main trends and make comparisons where relevant.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80",
    wordTarget: 170,
    estimatedMinutes: 20,
    tags: ["line-graph"],
  },
  {
    id: "ie-i-t1-2",
    category: "ielts",
    level: "intermediate",
    task: "task1",
    title: "Map — town centre",
    prompt:
      "The maps show a town centre in 1990 and today. Describe the changes.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=900&q=80",
    wordTarget: 170,
    estimatedMinutes: 20,
    tags: ["map"],
  },
  {
    id: "ie-i-t1-3",
    category: "ielts",
    level: "intermediate",
    task: "task1",
    title: "Pie charts — energy sources",
    prompt:
      "The pie charts compare energy sources used in a country in 2000 and 2020. Summarise the information.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=900&q=80",
    wordTarget: 170,
    estimatedMinutes: 20,
    tags: ["pie-chart"],
  },
  {
    id: "ie-i-t1-4",
    category: "ielts",
    level: "intermediate",
    task: "task1",
    title: "Mixed chart — tourism",
    prompt:
      "The charts show visitor numbers and spending in a city. Select and report the main features.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=900&q=80",
    wordTarget: 180,
    estimatedMinutes: 20,
    tags: ["mixed"],
  },

  // ——— IELTS · Intermediate · Task 2 ———
  {
    id: "ie-i-t2-1",
    category: "ielts",
    level: "intermediate",
    task: "task2",
    title: "Technology in education",
    prompt:
      "Technology has made education more accessible, but some say it reduces face-to-face learning quality. Discuss both sides and give your opinion.",
    promptType: "text",
    wordTarget: 280,
    estimatedMinutes: 40,
    tags: ["discuss-both"],
  },
  {
    id: "ie-i-t2-2",
    category: "ielts",
    level: "intermediate",
    task: "task2",
    title: "Urban migration",
    prompt:
      "More people are moving from rural areas to cities. What problems does this cause, and what solutions can you suggest?",
    promptType: "text",
    wordTarget: 280,
    estimatedMinutes: 40,
    tags: ["problem-solution"],
  },
  {
    id: "ie-i-t2-3",
    category: "ielts",
    level: "intermediate",
    task: "task2",
    title: "Advertising influence",
    prompt:
      "Advertising encourages people to buy unnecessary products. To what extent do you agree or disagree?",
    promptType: "text",
    wordTarget: 280,
    estimatedMinutes: 40,
    tags: ["agree-disagree"],
  },
  {
    id: "ie-i-t2-4",
    category: "ielts",
    level: "intermediate",
    task: "task2",
    title: "Gap year value",
    prompt:
      "Some students take a gap year before university. Is this a positive or negative development? Explain your view.",
    promptType: "text",
    wordTarget: 280,
    estimatedMinutes: 40,
    tags: ["positive-negative"],
  },

  // ——— IELTS · Advanced · Task 1 ———
  {
    id: "ie-a-t1-1",
    category: "ielts",
    level: "advanced",
    task: "task1",
    title: "Complex process — recycling",
    prompt:
      "The diagram illustrates a municipal recycling process. Summarise the stages and note any inputs or outputs of interest.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b4d5?w=900&q=80",
    wordTarget: 190,
    estimatedMinutes: 20,
    tags: ["process"],
  },
  {
    id: "ie-a-t1-2",
    category: "ielts",
    level: "advanced",
    task: "task1",
    title: "Multi-axis economic data",
    prompt:
      "The chart presents GDP growth and unemployment over a decade. Highlight correlations and anomalies.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&q=80",
    wordTarget: 190,
    estimatedMinutes: 20,
    tags: ["complex-chart"],
  },
  {
    id: "ie-a-t1-3",
    category: "ielts",
    level: "advanced",
    task: "task1",
    title: "Two maps — coastal town",
    prompt:
      "The maps show a coastal town before and after tourism development. Report the most significant changes.",
    promptType: "image",
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80",
    wordTarget: 190,
    estimatedMinutes: 20,
    tags: ["map"],
  },

  // ——— IELTS · Advanced · Task 2 ———
  {
    id: "ie-a-t2-1",
    category: "ielts",
    level: "advanced",
    task: "task2",
    title: "Globalisation and culture",
    prompt:
      "Globalisation is eroding local cultures. To what extent do you agree or disagree? Support your answer with examples.",
    promptType: "text",
    wordTarget: 320,
    estimatedMinutes: 40,
    tags: ["agree-disagree"],
  },
  {
    id: "ie-a-t2-2",
    category: "ielts",
    level: "advanced",
    task: "task2",
    title: "Scientific funding priorities",
    prompt:
      "Governments should fund scientific research that benefits society rather than research driven by curiosity alone. Discuss both views and give your opinion.",
    promptType: "text",
    wordTarget: 320,
    estimatedMinutes: 40,
    tags: ["discuss-both"],
  },
  {
    id: "ie-a-t2-3",
    category: "ielts",
    level: "advanced",
    task: "task2",
    title: "AI and employment",
    prompt:
      "Artificial intelligence will create more jobs than it destroys. Discuss the advantages and disadvantages of AI in the workplace, then present your view.",
    promptType: "text",
    wordTarget: 320,
    estimatedMinutes: 40,
    tags: ["advantages-disadvantages"],
  },
  {
    id: "ie-a-t2-4",
    category: "ielts",
    level: "advanced",
    task: "task2",
    title: "Criminal justice focus",
    prompt:
      "Some people believe prisons should focus on rehabilitation, while others emphasise punishment. Discuss both perspectives and give your own opinion.",
    promptType: "text",
    wordTarget: 320,
    estimatedMinutes: 40,
    tags: ["discuss-both"],
  },
];

export function filterQuestions(params: {
  category: WritingQuestion["category"];
  level: WritingQuestion["level"];
  task?: WritingQuestion["task"] | null;
}): WritingQuestion[] {
  return DEMO_QUESTIONS.filter((q) => {
    if (q.category !== params.category) return false;
    if (q.level !== params.level) return false;
    if (params.category === "ielts" && params.task) {
      return q.task === params.task;
    }
    return true;
  });
}

export function getQuestionById(id: string): WritingQuestion | undefined {
  return DEMO_QUESTIONS.find((q) => q.id === id);
}
