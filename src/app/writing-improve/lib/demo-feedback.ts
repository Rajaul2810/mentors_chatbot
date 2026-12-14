import type { WritingQuestion } from "./types";
import type { CriterionScore, WritingFeedback } from "./feedback-types";

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function roundHalf(n: number) {
  return Math.round(n * 2) / 2;
}

function wordCount(text: string) {
  const t = text.trim();
  if (!t) return 0;
  return t.split(/\s+/).length;
}

function coverageRatio(answer: string, target: number) {
  if (target <= 0) return 0;
  return clamp(wordCount(answer) / target, 0, 1.4);
}

function baseFromCoverage(ratio: number) {
  if (ratio < 0.35) return 0.42;
  if (ratio < 0.7) return 0.58;
  if (ratio < 1) return 0.72;
  if (ratio <= 1.15) return 0.82;
  return 0.76;
}

function criterion(
  key: string,
  label: string,
  labelBn: string,
  score: number,
  maxScore: number,
  strengths: string[],
  weaknesses: string[],
  suggestions: string[],
): CriterionScore {
  return {
    key,
    label,
    labelBn,
    score,
    maxScore,
    strengths,
    weaknesses,
    suggestions,
  };
}

const SHARED_WORD_MISTAKES = [
  {
    wrong: "informations",
    correct: "information",
    tip: "Information is uncountable — no plural -s.",
  },
  {
    wrong: "advices",
    correct: "advice",
    tip: "Advice is uncountable. Use 'some advice' or 'a piece of advice'.",
  },
  {
    wrong: "discuss about",
    correct: "discuss",
    tip: "Say 'discuss the topic', not 'discuss about'.",
  },
  {
    wrong: "in nowadays",
    correct: "nowadays",
    tip: "Use 'nowadays' alone — no 'in'.",
  },
];

const SHARED_SENTENCE_MISTAKES = [
  {
    wrong: "Although it is useful, but many students avoid it.",
    correct: "Although it is useful, many students avoid it.",
    tip: "Do not use 'although' and 'but' together.",
  },
  {
    wrong: "People is using more online resources.",
    correct: "People are using more online resources.",
    tip: "People = plural → use 'are'.",
  },
];

function academicFeedback(
  question: WritingQuestion,
  answer: string,
): WritingFeedback {
  const ratio = coverageRatio(answer, question.wordTarget);
  const base = baseFromCoverage(ratio);
  const content = clamp(Math.round(base * 100 + 4), 45, 92);
  const organisation = clamp(Math.round(base * 100 - 2), 42, 90);
  const vocabulary = clamp(Math.round(base * 100 - 6), 40, 88);
  const grammar = clamp(Math.round(base * 100 - 8), 38, 86);
  const overall = Math.round(
    (content + organisation + vocabulary + grammar) / 4,
  );

  return {
    category: "academic",
    overallScore: overall,
    overallLabel: `${overall}/100`,
    summary:
      "Your draft shows a clear attempt to answer the academic prompt. Focus next on tighter paragraph structure and more precise academic vocabulary.",
    summaryBn:
      "আপনার লেখায় প্রশ্নের উত্তর দেওয়ার চেষ্টা আছে। এখন অনুচ্ছেদের গঠন ও একাডেমিক শব্দভাণ্ডার আরও পরিষ্কার করুন।",
    criteria: [
      criterion(
        "content",
        "Content & Task",
        "বিষয়বস্তু",
        content,
        100,
        [
          "You addressed the main idea of the prompt.",
          "Some supporting points are present.",
        ],
        [
          "One or two ideas need clearer explanation with examples.",
          "Conclusion could restatement the main claim more clearly.",
        ],
        [
          "Add one short academic example or source-style reference (even fictional for practice).",
          "End with a one-sentence takeaway linked to the prompt.",
        ],
      ),
      criterion(
        "organisation",
        "Organisation",
        "গঠন ও প্রবাহ",
        organisation,
        100,
        ["Ideas are mostly in a logical order."],
        ["Some sentences jump without linking words."],
        [
          "Use connectors: however, therefore, in addition, for example.",
          "One idea = one paragraph when possible.",
        ],
      ),
      criterion(
        "vocabulary",
        "Vocabulary",
        "শব্দভাণ্ডার",
        vocabulary,
        100,
        ["Basic academic words are used correctly in places."],
        ["A few informal words reduce academic tone."],
        [
          "Replace 'a lot of' → 'a significant number of' / 'considerable'.",
          "Keep a mini list of 10 academic verbs: analyse, evaluate, demonstrate.",
        ],
      ),
      criterion(
        "grammar",
        "Grammar & Accuracy",
        "ব্যাকরণ",
        grammar,
        100,
        ["Most simple sentences are readable."],
        ["Article and subject–verb agreement slips are common for BD learners."],
        [
          "Check a/an/the before countable nouns.",
          "Read aloud once to catch missing verbs.",
        ],
      ),
    ],
    wordMistakes: SHARED_WORD_MISTAKES,
    sentenceMistakes: SHARED_SENTENCE_MISTAKES,
    topPriorities: [
      "Answer every part of the academic prompt in clear paragraphs.",
      "Link sentences with academic connectors.",
      "Fix article and uncountable-noun mistakes.",
    ],
    nextFocus: {
      title: "Next practice focus",
      action: "Rewrite your weakest paragraph with one clear topic sentence.",
      practiceTip:
        "Topic sentence → 2 supporting sentences → 1 example → closing line.",
    },
    improvedVersion:
      "Academic writing improves when each paragraph carries one clear claim. After stating the main idea, support it with reasoned explanation and a concrete example. Finally, close by linking the point back to the question so the reader sees purpose and control.",
    motivation:
      "Good progress. Clear structure plus careful grammar will lift your academic score quickly — keep practising short focused rewrites.",
  };
}

function businessFeedback(
  question: WritingQuestion,
  answer: string,
): WritingFeedback {
  const ratio = coverageRatio(answer, question.wordTarget);
  const base = baseFromCoverage(ratio);
  const clarity = clamp(Math.round(base * 100 + 2), 48, 93);
  const tone = clamp(Math.round(base * 100 - 1), 45, 91);
  const structure = clamp(Math.round(base * 100), 46, 90);
  const accuracy = clamp(Math.round(base * 100 - 7), 40, 86);
  const overall = Math.round((clarity + tone + structure + accuracy) / 4);

  return {
    category: "business",
    overallScore: overall,
    overallLabel: `${overall}/100`,
    summary:
      "Your workplace writing is understandable. Make it sharper: lead with the purpose, keep a polite professional tone, and end with a clear next step.",
    summaryBn:
      "আপনার বিজনেস লেখা বোঝা যায়। এখন শুরুতে উদ্দেশ্য লিখুন, ভদ্র প্রফেশনাল টোন রাখুন, এবং শেষে স্পষ্ট next step দিন।",
    criteria: [
      criterion(
        "clarity",
        "Clarity & Purpose",
        "স্পষ্টতা",
        clarity,
        100,
        ["Reader can mostly understand your message."],
        ["Purpose is delayed — busy readers need it in the first lines."],
        [
          "Open with: why you are writing + what you need.",
          "Keep sentences short (15–20 words when possible).",
        ],
      ),
      criterion(
        "tone",
        "Professional Tone",
        "পেশাদার ভাষা",
        tone,
        100,
        ["Overall tone is polite."],
        ["A few phrases sound too casual for workplace email/memo."],
        [
          "Prefer: 'Please find attached' / 'I would appreciate your feedback'.",
          "Avoid: 'Hey', 'ASAP!!!', overly emotional language.",
        ],
      ),
      criterion(
        "structure",
        "Structure",
        "গঠন",
        structure,
        100,
        ["Content covers useful points."],
        ["Action item is not highlighted clearly."],
        [
          "Use: Context → Details → Action requested → Closing.",
          "Put dates, names, and amounts on their own lines when helpful.",
        ],
      ),
      criterion(
        "accuracy",
        "Language Accuracy",
        "ভাষার সঠিকতা",
        accuracy,
        100,
        ["Key message words are mostly correct."],
        ["Small grammar issues can reduce professionalism."],
        [
          "Proofread names, dates, and figures twice.",
          "Use complete sentences in formal emails.",
        ],
      ),
    ],
    wordMistakes: [
      {
        wrong: "kindly do the needful",
        correct: "please complete the required steps",
        tip: "Prefer clear modern business English.",
      },
      {
        wrong: "revert back",
        correct: "reply / get back to you",
        tip: "'Revert' alone is enough; 'back' is redundant.",
      },
      ...SHARED_WORD_MISTAKES.slice(0, 2),
    ],
    sentenceMistakes: [
      {
        wrong: "I want that you send the file today.",
        correct: "Could you please send the file today?",
        tip: "Use polite request forms in workplace writing.",
      },
      ...SHARED_SENTENCE_MISTAKES.slice(0, 1),
    ],
    topPriorities: [
      "State purpose in the first two lines.",
      "Keep a polite, modern professional tone.",
      "End with one clear action and deadline if needed.",
    ],
    nextFocus: {
      title: "Next practice focus",
      action: "Rewrite your opening to answer: Why am I writing?",
      practiceTip:
        "Subject line + first sentence should make the request obvious.",
    },
    improvedVersion:
      "I am writing to confirm the Q3 delivery timeline and request your approval by Thursday. The shipment is ready, and finance needs confirmation before invoicing. Please reply with approval or any required changes so we can proceed on schedule.",
    motivation:
      "Strong workplace writers are clear and kind. One sharper rewrite of your opening will already make this feel more professional.",
  };
}

function medicalFeedback(
  question: WritingQuestion,
  answer: string,
): WritingFeedback {
  const ratio = coverageRatio(answer, question.wordTarget);
  const base = baseFromCoverage(ratio);
  const clarity = clamp(Math.round(base * 100 + 1), 46, 92);
  const appropriateness = clamp(Math.round(base * 100), 44, 90);
  const structure = clamp(Math.round(base * 100 - 2), 42, 89);
  const accuracy = clamp(Math.round(base * 100 - 6), 40, 87);
  const overall = Math.round(
    (clarity + appropriateness + structure + accuracy) / 4,
  );

  return {
    category: "medical",
    overallScore: overall,
    overallLabel: `${overall}/100`,
    summary:
      "Your medical writing communicates the main message. Improve by using plain language for patients, precise terms for clinical notes, and a safe clear structure.",
    summaryBn:
      "মেডিকেল লেখায় মূল বার্তা আছে। রোগীর জন্য সহজ ভাষা, ক্লিনিক্যাল নোটে সঠিক শব্দ, এবং নিরাপদ স্পষ্ট গঠন ব্যবহার করুন।",
    criteria: [
      criterion(
        "clarity",
        "Clarity for Reader",
        "পাঠকের জন্য স্পষ্টতা",
        clarity,
        100,
        ["Main instruction or message is present."],
        ["Some sentences are long for patients or busy staff."],
        [
          "Prefer short sentences and familiar words for patient leaflets.",
          "Define any necessary medical term in plain English once.",
        ],
      ),
      criterion(
        "appropriateness",
        "Clinical Appropriateness",
        "উপযুক্ততা",
        appropriateness,
        100,
        ["Tone is generally careful and respectful."],
        ["Safety advice or warning signs could be clearer."],
        [
          "Always include what to do if symptoms worsen.",
          "Avoid alarming language; stay calm and factual.",
        ],
      ),
      criterion(
        "structure",
        "Structure",
        "গঠন",
        structure,
        100,
        ["Information is grouped somewhat logically."],
        ["Steps or sections need clearer headings/order."],
        [
          "Use order: What → Why → How → When to seek help.",
          "Number steps for instructions (1, 2, 3).",
        ],
      ),
      criterion(
        "accuracy",
        "Language Accuracy",
        "ভাষার সঠিকতা",
        accuracy,
        100,
        ["Key words are mostly readable."],
        ["Small grammar issues may confuse dosage/timing instructions."],
        [
          "Double-check numbers, times, and units.",
          "Write 'twice daily' with timing if possible (e.g. morning and night).",
        ],
      ),
    ],
    wordMistakes: [
      {
        wrong: "take medicine two time",
        correct: "take the medicine twice a day",
        tip: "Use 'twice' and include 'a day' for clarity.",
      },
      {
        wrong: "patient have pain",
        correct: "the patient has pain",
        tip: "Subject–verb agreement: patient → has.",
      },
      ...SHARED_WORD_MISTAKES.slice(0, 2),
    ],
    sentenceMistakes: [
      {
        wrong: "If pain increase go doctor immediately.",
        correct:
          "If the pain increases, contact a doctor immediately.",
        tip: "Add articles and complete the verb form.",
      },
      ...SHARED_SENTENCE_MISTAKES.slice(0, 1),
    ],
    topPriorities: [
      "Make instructions short, ordered, and easy to follow.",
      "Include warning signs and when to seek help.",
      "Check grammar around numbers, timing, and verbs.",
    ],
    nextFocus: {
      title: "Next practice focus",
      action: "Rewrite advice as numbered steps a patient can follow.",
      practiceTip:
        "Test: can a family member follow this without asking questions?",
    },
    improvedVersion:
      "Take one tablet in the morning and one tablet at night after food. Do not skip doses. If you develop severe pain, fever, or vomiting, contact the clinic the same day. Bring this advice sheet to your follow-up visit.",
    motivation:
      "Clear medical writing protects patients. Your next rewrite should focus on short steps and safety advice — that alone raises quality a lot.",
  };
}

function ieltsFeedback(
  question: WritingQuestion,
  answer: string,
): WritingFeedback {
  const ratio = coverageRatio(answer, question.wordTarget);
  const base = baseFromCoverage(ratio);
  const ta = roundHalf(clamp(base * 9 - 0.5, 4.0, 7.5));
  const cc = roundHalf(clamp(base * 9 - 0.7, 4.0, 7.0));
  const lr = roundHalf(clamp(base * 9 - 0.9, 4.0, 7.0));
  const gra = roundHalf(clamp(base * 9 - 1.0, 3.5, 6.5));
  const overall = roundHalf((ta + cc + lr + gra) / 4);
  const isTask1 = question.task === "task1";
  const taLabel = isTask1 ? "Task Achievement" : "Task Response";

  return {
    category: "ielts",
    overallScore: overall,
    overallLabel: `Band ${overall.toFixed(1)}`,
    summary: isTask1
      ? "Your Task 1 response covers some key features. Strengthen the overview and make comparisons clearer to push the band higher."
      : "Your Task 2 essay presents a position. Develop ideas with clearer examples and improve cohesion for a higher band.",
    summaryBn: isTask1
      ? "Task 1-এ কিছু মূল তথ্য আছে। Overview আরও শক্ত করুন এবং তুলনা স্পষ্ট করুন।"
      : "Task 2-এ আপনার মত আছে। উদাহরণ দিয়ে আইডিয়া বাড়ান এবং কোহিশন উন্নত করুন।",
    criteria: [
      criterion(
        "taskAchievement",
        taLabel,
        isTask1 ? "টাস্ক পূরণ" : "টাস্ক রেসপন্স",
        ta,
        9,
        isTask1
          ? [
              "You selected some relevant data from the visual.",
              "There is an attempt at an overview.",
            ]
          : [
              "You addressed the question topic.",
              "A position is visible in places.",
            ],
        isTask1
          ? [
              "Overview needs a clearer 'big picture' statement.",
              "More accurate comparisons between categories would help.",
            ]
          : [
              "Some parts of the question need fuller development.",
              "Examples are thin or too general.",
            ],
        isTask1
          ? [
              "Write overview after introduction: overall trend + biggest contrast.",
              "Avoid listing every number — group and compare.",
            ]
          : [
              "Plan 2 body paragraphs with one main idea each.",
              "Add one concrete Bangladesh/local or global example.",
            ],
      ),
      criterion(
        "coherenceAndCohesion",
        "Coherence & Cohesion",
        "সংযোগ ও প্রবাহ",
        cc,
        9,
        ["Paragraphing is attempted."],
        ["Linking is repetitive or missing between sentences."],
        [
          "Vary linkers: however, furthermore, as a result, in contrast.",
          "Do not overuse 'Firstly/Secondly/Thirdly' in every essay.",
        ],
      ),
      criterion(
        "lexicalResource",
        "Lexical Resource",
        "শব্দভাণ্ডার",
        lr,
        9,
        ["Enough vocabulary to communicate the main points."],
        ["Some word choice is inaccurate or memorised."],
        [
          "Learn topic collocations (e.g. 'raise awareness', 'achieve a goal').",
          "Avoid translating Bangla idioms word-for-word into English.",
        ],
      ),
      criterion(
        "grammaticalRangeAndAccuracy",
        "Grammatical Range & Accuracy",
        "ব্যাকরণের পরিসর ও সঠিকতা",
        gra,
        9,
        ["Simple structures are mostly controlled."],
        ["Complex sentences often break; articles and S-V agreement slip."],
        [
          "Practise one complex pattern: Although…, … / While…, …",
          "After writing, scan only for articles (a/an/the) once.",
        ],
      ),
    ],
    wordMistakes: SHARED_WORD_MISTAKES,
    sentenceMistakes: SHARED_SENTENCE_MISTAKES,
    topPriorities: isTask1
      ? [
          "Write a clear overview (not just details).",
          "Compare key features instead of describing every number.",
          "Fix grammar that blocks meaning (agreement, articles).",
        ]
      : [
          "Answer all parts of the question with a clear opinion.",
          "Develop each body idea with explanation + example.",
          "Improve cohesion and fix high-frequency grammar errors.",
        ],
    nextFocus: {
      title: "Next band focus",
      action: isTask1
        ? "Rewrite only your overview in 2 strong sentences."
        : "Rewrite one body paragraph with example + explanation.",
      practiceTip:
        "Aim for clarity first. Band rises when the examiner never feels lost.",
    },
    improvedVersion: isTask1
      ? "The chart compares four categories over the period shown. Overall, one category remained dominant while another rose steadily. In detail, Group A was highest at the start, whereas Group B overtook the others by the end. The remaining groups stayed comparatively low throughout."
      : "While technology creates new opportunities, its impact on education depends on how schools use it. Online tools can widen access for students in remote areas, including many learners in Bangladesh. However, without teacher guidance, screens may reduce deep discussion. Therefore, schools should blend digital resources with strong classroom interaction.",
    motivation:
      "You are building real IELTS writing control. Fix overview/idea development first — that usually moves the band faster than memorising rare words.",
    bandSamples: [
      {
        targetBand: Math.min(9, overall + 1),
        writing: isTask1
          ? "Overall, the data reveal a clear shift: one category leads for most of the period, while another rises sharply toward the end. The remaining groups fluctuate only slightly and remain comparatively low."
          : "In my view, governments should invest in both curiosity-driven and applied research, because breakthroughs often begin without an immediate commercial goal yet later transform society.",
        whyHigher: [
          "Clearer overview / position in the opening stage.",
          "More precise comparisons or examples.",
          "Cleaner complex sentences with fewer grammar slips.",
        ],
      },
      {
        targetBand: Math.min(9, overall + 1.5),
        writing: isTask1
          ? "The chart illustrates changes across four groups. Overall, Category A dominated early on, whereas Category B increased markedly and became the largest by the final year. Categories C and D remained relatively stable and consistently lower."
          : "Although applied research delivers visible benefits quickly, curiosity-driven science expands the foundation for future innovation. A balanced funding model therefore protects both immediate public needs and long-term discovery.",
        whyHigher: [
          "Natural academic vocabulary with accurate collocations.",
          "Smooth cohesion without mechanical linkers.",
          "Fully developed ideas with controlled grammar.",
        ],
      },
    ],
  };
}

/** Build demo feedback for the active question + answer (replace with API later). */
export function buildDemoFeedback(
  question: WritingQuestion,
  answer: string,
): WritingFeedback {
  switch (question.category) {
    case "business":
      return businessFeedback(question, answer);
    case "medical":
      return medicalFeedback(question, answer);
    case "ielts":
      return ieltsFeedback(question, answer);
    case "academic":
    default:
      return academicFeedback(question, answer);
  }
}
