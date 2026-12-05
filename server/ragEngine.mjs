import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KB_PATH = new URL('./data/knowledgeBase.json', import.meta.url);

let cachedKb = null;

export async function loadKnowledgeBase() {
  if (cachedKb) return cachedKb;
  const raw = await fs.readFile(KB_PATH, 'utf8');
  cachedKb = JSON.parse(raw);
  return cachedKb;
}

const SYNONYM_MAP = {
  lang: 'programming',
  langs: 'programming',
  coder: 'programming',
  coding: 'programming',
  programing: 'programming',
  program: 'programming',
  skils: 'skills',
  skil: 'skills',
  tech: 'technical',
  stack: 'technical',
  technologies: 'technical',
  technology: 'technical',
  abilities: 'skills',
  capability: 'skills',
  capabilities: 'skills',
  know: 'skills',
  knowledge: 'skills',
  gpa: 'cgpa',
  grade: 'cgpa',
  grades: 'cgpa',
  score: 'cgpa',
  scores: 'cgpa',
  marks: 'cgpa',
  percentage: 'cgpa',
  study: 'education',
  studying: 'education',
  studied: 'education',
  degree: 'education',
  qualification: 'education',
  qualifications: 'education',
  college: 'education',
  university: 'education',
  school: 'education',
  intern: 'internship',
  internships: 'internship',
  intership: 'internship',
  work: 'experience',
  worked: 'experience',
  job: 'experience',
  jobs: 'experience',
  career: 'experience',
  cert: 'certifications',
  certs: 'certifications',
  certificate: 'certifications',
  certificates: 'certifications',
  certification: 'certifications',
  certficate: 'certifications',
  course: 'certifications',
  courses: 'certifications',
  award: 'achievements',
  awards: 'achievements',
  prize: 'achievements',
  prizes: 'achievements',
  won: 'achievements',
  win: 'achievements',
  hackathon: 'achievements',
  recognition: 'achievements',
  achievment: 'achievements',
  achievments: 'achievements',
  proj: 'projects',
  projct: 'projects',
  projcts: 'projects',
  project: 'projects',
  built: 'projects',
  build: 'projects',
  created: 'projects',
  developed: 'projects',
  apps: 'projects',
  application: 'projects',
  applications: 'projects',
  extra: 'additional',
  other: 'additional',
  typewriting: 'typing',
  recruiter: 'consider',
  recruiters: 'consider',
  hire: 'consider',
  hiring: 'consider',
  unique: 'different',
  standout: 'different',
  special: 'different',
  worth: 'consider',
  why: 'consider',
  reach: 'contact',
  email: 'contact',
  mail: 'contact',
  linkedin: 'contact',
  connect: 'contact',
  db: 'database',
  dbms: 'database',
  databases: 'database',
  ml: 'machine',
  ai: 'artificial',
  cv: 'vision',
  resume: 'contact',
};

const KNOWN_TECH_TERMS = new Map([
  ['python', 'Yes — Python is listed under Abinaya\'s Programming skills. She uses it in Sign Speak AI 2.0 (Flask, MediaPipe, TensorFlow/Keras, OpenCV) and the Academic Project Planning Agent (FastAPI, NetworkX).'],
  ['java', 'Yes — Java is listed among Abinaya\'s core Programming languages for object-oriented design and problem-solving.'],
  ['c++', 'Yes — C++ is listed among Abinaya\'s Programming skills.'],
  ['cpp', 'Yes — C++ is listed among Abinaya\'s Programming skills.'],
  ['html', 'Yes — HTML is listed under Abinaya\'s Web Development skills and used in her web interfaces.'],
  ['css', 'Yes — CSS is listed under Abinaya\'s Web Development skills and used in her project frontends.'],
  ['javascript', 'Yes — JavaScript is listed under Abinaya\'s Web Development skills (and she has also worked with TypeScript and React 19 in the Academic Project Planning Agent).'],
  ['js', 'Yes — JavaScript is listed under Abinaya\'s Web Development skills.'],
  ['typescript', 'Yes — Abinaya used TypeScript and React 19 in the Academic Project Planning and Milestone Reasoning Agent.'],
  ['react', 'Yes — React 19 (with TypeScript and React Flow) was used in her Academic Project Planning and Milestone Reasoning Agent.'],
  ['sql', 'Yes — SQL (alongside MySQL) is listed under Abinaya\'s Database skills. She also completed the NPTEL Database Management System (DBMS) certification and designed SQLite schemas (SQLSchema.sql) in Sign Speak AI 2.0.'],
  ['mysql', 'Yes — MySQL is listed under Abinaya\'s Database skills.'],
  ['sqlite', 'Yes — SQLite is used in Sign Speak AI 2.0 to persist recognized gesture history.'],
  ['machine learning', 'Yes — Machine Learning is listed under Abinaya\'s AI & Data Science skills, applied in Sign Speak AI 2.0, OIL-TWIN AI (collaborative), and her Cybernaut AI/ML internship.'],
  ['data analysis', 'Yes — Data Analysis is listed under Abinaya\'s AI & Data Science skills, reinforced by her NPTEL Data Science for Engineers certification.'],
  ['nlp', 'Yes — Natural Language Processing (NLP) is listed under Abinaya\'s AI & Data Science skills, supported by her NPTEL Deep Learning for Natural Language Processing certification.'],
  ['github', 'Yes — GitHub is listed under her Tools, and she maintains her repositories at https://github.com/Abinaya2006382.'],
  ['vs code', 'Yes — VS Code is listed among her development Tools.'],
  ['vscode', 'Yes — VS Code is listed among her development Tools.'],
  ['excel', 'Yes — Excel is listed among her Tools for structured data and analysis tasks.'],
  ['flask', 'Yes — Flask (REST API) is used in Sign Speak AI 2.0.'],
  ['fastapi', 'Yes — FastAPI is used in the backend of her Academic Project Planning and Milestone Reasoning Agent.'],
  ['tensorflow', 'Yes — TensorFlow/Keras is used for gesture classification in Sign Speak AI 2.0.'],
  ['mediapipe', 'Yes — MediaPipe is used for 21-point hand landmark extraction in Sign Speak AI 2.0.'],
  ['opencv', 'Yes — OpenCV is used for webcam frame handling in Sign Speak AI 2.0.'],
  ['networkx', 'Yes — NetworkX is used for DAG topological sorting and Critical Path Method calculations in her Academic Project Planning Agent.'],
  ['tamil', 'Yes — Abinaya speaks English and Tamil, and holds Junior and Senior level typing skills in both English and Tamil.'],
]);

const UNLISTED_TECH_CANDIDATES = [
  'rust', 'golang', 'go', 'ruby', 'php', 'swift', 'kotlin', 'scala', 'r', 'perl',
  'kubernetes', 'k8s', 'aws', 'azure', 'gcp', 'mongodb', 'postgresql', 'postgres',
  'graphql', 'angular', 'vue', 'django', 'spring', 'pytorch', 'spark', 'hadoop', 'tableau', 'power bi',
];

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'can', 'did', 'do', 'does', 'for', 'from',
  'had', 'has', 'have', 'her', 'hers', 'how', 'i', 'in', 'is', 'it', 'its', 'me', 'my', 'of',
  'on', 'or', 'she', 'tell', 'that', 'the', 'their', 'them', 'this', 'to', 'was', 'what', 'when',
  'where', 'which', 'who', 'why', 'will', 'with', 'you', 'your',
]);

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/c\+\+/g, 'cpp')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !STOP_WORDS.has(w));
}

function buildVocabulary(kb) {
  const vocab = new Set(Object.values(SYNONYM_MAP));
  for (const chunk of Object.values(kb)) {
    for (const kw of chunk.keywords || []) {
      vocab.add(kw.toLowerCase());
    }
  }
  return Array.from(vocab);
}

function normalizeTokens(rawTokens, vocab) {
  const normalized = new Set();
  for (const raw of rawTokens) {
    const mapped = SYNONYM_MAP[raw] || raw;
    normalized.add(mapped);
    if (mapped.length >= 4 && !vocab.includes(mapped)) {
      const maxDist = mapped.length >= 6 ? 2 : 1;
      let best = null;
      let bestDist = maxDist + 1;
      for (const word of vocab) {
        if (Math.abs(word.length - mapped.length) > maxDist) continue;
        const d = levenshtein(mapped, word);
        if (d < bestDist) {
          bestDist = d;
          best = word;
        }
      }
      if (best) normalized.add(SYNONYM_MAP[best] || best);
    }
  }
  return Array.from(normalized);
}

function detectFollowUpContext(question, history, kb) {
  const lower = question.toLowerCase();
  const isFollowUp =
    /\b(it|that|this|they|them|those|more|details|elaborate|explain more|tech stack|stack|first one|second one|third one|collaborative|team)\b/.test(lower) ||
    lower.split(/\s+/).length <= 5;

  if (!isFollowUp || !Array.isArray(history) || history.length === 0) {
    return null;
  }

  if (/\b(first|1st)\b/.test(lower)) return 'project_sign_speak';
  if (/\b(second|2nd)\b/.test(lower)) return 'project_academic_agent';
  if (/\b(third|3rd)\b/.test(lower)) return 'project_oil_twin';

  const recentText = history
    .slice(-4)
    .map((m) => String(m.content || '').toLowerCase())
    .join(' ');

  const candidates = [
    { id: 'project_sign_speak', markers: ['sign speak', 'sign-speak', 'mediapipe', 'gesture'] },
    { id: 'project_academic_agent', markers: ['academic project planning', 'milestone reasoning', 'networkx', 'critical path'] },
    { id: 'project_oil_twin', markers: ['oil-twin', 'oil twin', 'oilfield'] },
    { id: 'experience', markers: ['cybernaut', 'internship', 'codec'] },
    { id: 'certifications', markers: ['nptel', 'nasscom', 'agentblazer', 'certification'] },
    { id: 'education', markers: ['v.s.b', 'cgpa', 'kongu', 'sslc', 'hsc'] },
    { id: 'achievements', markers: ['hackfusion', 'coimbatore institute', '2nd prize'] },
  ];

  for (const c of candidates) {
    if (c.markers.some((m) => recentText.includes(m)) && kb[c.id]) {
      return c.id;
    }
  }
  return null;
}

export async function retrieveRelevantChunks(question, history = []) {
  const kb = await loadKnowledgeBase();
  const vocab = buildVocabulary(kb);
  const rawTokens = tokenize(question);
  const normTokens = normalizeTokens(rawTokens, vocab);
  const followUpId = detectFollowUpContext(question, history, kb);

  const scored = Object.values(kb).map((chunk) => {
    let score = 0;
    const kwSet = new Set((chunk.keywords || []).map((k) => k.toLowerCase()));
    const titleWords = new Set(tokenize(chunk.title));
    const bodyWords = new Set(tokenize(JSON.stringify(chunk.content)));

    for (const token of normTokens) {
      if (kwSet.has(token)) score += 4;
      if (titleWords.has(token)) score += 2;
      if (bodyWords.has(token)) score += 1;
    }

    if (followUpId && chunk.id === followUpId) {
      score += 6;
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((item) => item.score > 0).slice(0, 6);

  return {
    kb,
    rawTokens,
    normTokens,
    followUpId,
    retrieved: top.length > 0 ? top.map((t) => t.chunk) : [kb.profile, kb.differentiators],
    topScore: scored[0]?.score || 0,
  };
}

export function composeGroundedRagAnswer(question, retrievalResult) {
  const { kb, normTokens, followUpId, retrieved } = retrievalResult;
  const qLower = question.toLowerCase().replace(/c\+\+/g, 'cpp').trim();

  // 1. Specific "Does she know <X>?" or single technology query
  const asksYesNoKnowledge =
    /\b(does she|do you|is she|has she|know|knows|familiar|experience with|proficient in|worked with|use|uses)\b/.test(qLower);

  if (asksYesNoKnowledge) {
    for (const [term, detail] of KNOWN_TECH_TERMS.entries()) {
      const regex = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(qLower)) {
        return detail;
      }
    }
    for (const unlisted of UNLISTED_TECH_CANDIDATES) {
      const regex = new RegExp(`\\b${unlisted}\\b`, 'i');
      if (regex.test(qLower)) {
        return `Abinaya's portfolio does not list experience with ${unlisted.toUpperCase()}. Her documented programming and technical skills are Python, Java, C++, HTML, CSS, JavaScript, SQL, MySQL, Machine Learning, Data Analysis, and NLP, along with GitHub, VS Code, and Excel.`;
      }
    }
  }

  const has = (t) => normTokens.includes(t);

  // Programming languages vs spoken languages
  if (has('programming') || (has('languages') && !has('spoken') && !has('tamil') && !has('typing'))) {
    if (!has('skills') || /\b(programming|coding)\b/.test(qLower)) {
      return `Abinaya has listed Python, Java, and C++ among her programming skills:\n• Python: Used in Sign Speak AI 2.0 (Flask, MediaPipe, TensorFlow/Keras, OpenCV) and the Academic Project Planning Agent (FastAPI, NetworkX).\n• Java: Object-oriented programming and structured problem-solving.\n• C++: Foundational programming and logic building.`;
    }
  }

  if (has('additional') || has('typing') || (has('tamil') && !has('karur'))) {
    return `Abinaya's additional skills include:\n• English and Tamil Typing — Junior and Senior levels.\n• Bilingual communication in English and Tamil.`;
  }

  if (/\b(cgpa|gpa|grade|marks|sslc|hsc|percentage)\b/.test(qLower) || (has('cgpa') && !has('projects'))) {
    const edu = kb.education.content;
    return `Abinaya's academic record:\n• B.Tech Artificial Intelligence and Data Science — ${edu.currentDegree.institution} (${edu.currentDegree.period}): CGPA ${edu.currentDegree.cgpa}\n• Higher Secondary & SSLC — ${edu.schooling.institution} (${edu.schooling.period}): SSLC ${edu.schooling.sslc} | HSC ${edu.schooling.hsc}`;
  }

  if (has('education') && !has('projects') && !has('skills')) {
    const edu = kb.education.content;
    return `Abinaya's educational qualifications:\n• ${edu.currentDegree.degree} at ${edu.currentDegree.institution} (${edu.currentDegree.period}) — CGPA: ${edu.currentDegree.cgpa}\n• ${edu.schooling.institution} (${edu.schooling.period}) — SSLC: ${edu.schooling.sslc}, HSC: ${edu.schooling.hsc}`;
  }

  if (has('different') || has('consider')) {
    const pts = kb.differentiators.content.points;
    return `A recruiter should consider Abinaya S for her combination of applied AI building, strong fundamentals, and real-world initiative:\n${pts.map((p) => `• ${p}`).join('\n')}`;
  }

  const asksAllProjects =
    /\b(all|three|3|her projects|projects)\b/.test(qLower) &&
    !has('sign') &&
    !has('academic') &&
    !has('oil') &&
    !followUpId;

  if (asksAllProjects || (has('projects') && !has('sign') && !has('academic') && !has('oil') && !followUpId)) {
    const p1 = kb.project_sign_speak.content;
    const p2 = kb.project_academic_agent.content;
    const p3 = kb.project_oil_twin.content;
    return `Abinaya has worked on three featured projects:\n• ${p1.name} (Individual): ${p1.description} Built with Python, TensorFlow/Keras, MediaPipe, OpenCV, Flask, and SQLite.\n• ${p2.name} (Individual): ${p2.description} Built with React 19, TypeScript, React Flow, FastAPI, and NetworkX (DAG & Critical Path Method).\n• ${p3.name} (Collaborative Team Project): ${p3.description} Developed collaboratively with a team rather than as sole author.`;
  }

  if (followUpId === 'project_sign_speak' || has('sign') || has('speak')) {
    const p = kb.project_sign_speak.content;
    if (/\b(stack|tech|tools|database|model)\b/.test(qLower)) {
      return `Sign Speak AI 2.0 uses: ${p.techStack.join(', ')}.\nArchitecture: ${p.architecture}`;
    }
    return `${p.name} (${p.ownership}):\n• ${p.description}\n• How it works: ${p.architecture}\n• Tech Stack: ${p.techStack.join(', ')}\n• GitHub: ${p.github}`;
  }

  if (followUpId === 'project_academic_agent' || has('academic') || has('milestone') || has('planning')) {
    const p = kb.project_academic_agent.content;
    if (/\b(stack|tech|tools|backend|frontend)\b/.test(qLower)) {
      return `${p.name} uses: ${p.techStack.join(', ')}.\nArchitecture: ${p.architecture}`;
    }
    return `${p.name} (${p.ownership}):\n• ${p.description}\n• Architecture: ${p.architecture}\n• Tech Stack: ${p.techStack.join(', ')}\n• GitHub: ${p.github}`;
  }

  if (followUpId === 'project_oil_twin' || has('oil') || has('twin')) {
    const p = kb.project_oil_twin.content;
    return `${p.name} (${p.ownership}):\n• ${p.description}\n• GitHub: ${p.github}`;
  }

  if (has('skills') || has('technical')) {
    return `Abinaya's verified technical skills span:\n• Programming: Python, Java, C++\n• Web Development: HTML, CSS, JavaScript\n• Database: SQL, MySQL\n• AI & Data Science: Machine Learning, Data Analysis, Natural Language Processing (NLP)\n• Tools: GitHub, VS Code, Excel\n• Additional Skills: English and Tamil Typing (Junior and Senior levels)`;
  }

  if (has('internship') || has('experience') || has('cybernaut') || has('codec')) {
    return `Yes — Abinaya has AI/ML internship experience:\n• AI/ML Intern at Cybernaut: Practical exposure to AI/ML concepts and project-oriented technical activities.\n• Artificial Intelligence Intern at Codec Technologies Pvt. Ltd. (AICTE & ICAC Approved credential).\nShe has also applied AI/ML across Sign Speak AI 2.0, the Academic Project Planning Agent, and collaborative work on OIL-TWIN AI.`;
  }

  const asksCerts = has('certifications') || has('nptel') || has('nasscom') || has('salesforce') || has('agentblazer');
  const asksAch = has('achievements') || has('cit') || has('hackfusion');
  if (asksCerts && asksAch) {
    return `Certifications:\n${kb.certifications.content.items.map((c) => `• ${c}`).join('\n')}\n\nAchievements:\n${kb.achievements.content.items.map((a) => `• ${a}`).join('\n')}`;
  }
  if (asksCerts) {
    return `Abinaya has completed the following verified certifications:\n${kb.certifications.content.items.map((c) => `• ${c}`).join('\n')}`;
  }
  if (asksAch) {
    return `Abinaya's recognized achievements:\n${kb.achievements.content.items.map((a) => `• ${a}`).join('\n')}`;
  }

  if (has('contact')) {
    const c = kb.contact.content;
    return `You can connect with Abinaya S via:\n• Email: ${c.email}\n• LinkedIn: ${c.linkedin}\n• GitHub: ${c.github}\n• Location: ${c.location}\n• Resume: ${c.resume}`;
  }

  if (has('who') || has('abinaya') || has('about') || has('profile') || /\bwho is\b/.test(qLower)) {
    const p = kb.profile.content;
    const edu = kb.education.content.currentDegree;
    return `${p.name} is a ${edu.degree} student at ${edu.institution} (${edu.period}, CGPA ${edu.cgpa}) based in ${p.location}. She builds practical AI and full-stack software projects—including Sign Speak AI 2.0 and the Academic Project Planning & Milestone Reasoning Agent—alongside collaborative work on OIL-TWIN AI and AI/ML internship exposure at Cybernaut.`;
  }

  if (retrievalResult.topScore >= 4 && retrieved.length > 0) {
    const lines = retrieved.slice(0, 2).map((chunk) => {
      if (chunk.id === 'education') {
        return `• Education: B.Tech AI & Data Science at V.S.B. Engineering College (CGPA 8.60, 2024–2028); Kongu HSS (SSLC 88.6%, HSC 86%).`;
      }
      if (chunk.id === 'experience') {
        return `• Experience: AI/ML Intern at Cybernaut and Artificial Intelligence Intern credential from Codec Technologies Pvt. Ltd. (AICTE & ICAC Approved).`;
      }
      if (chunk.id === 'certifications') {
        return `• Certifications: ${chunk.content.items.join('; ')}.`;
      }
      if (chunk.id === 'achievements') {
        return `• Achievements: ${chunk.content.items.join('; ')}.`;
      }
      if (chunk.id === 'differentiators') {
        return `• Key Strengths: ${chunk.content.points.join(' ')}`;
      }
      return `• ${chunk.title}: ${chunk.content.description || chunk.content.summary || ''}`;
    });
    return `Here is what Abinaya's verified portfolio contains:\n${lines.join('\n')}`;
  }

  return `The portfolio does not contain specific information answering "${question.trim()}". I can answer questions grounded in Abinaya's verified technical skills, programming languages, projects (Sign Speak AI 2.0, Academic Project Planning Agent, OIL-TWIN AI), Cybernaut internship, certifications, CIT & HackFusion 2026 achievements, education (CGPA 8.60), and contact links.`;
}

export async function answerWithRagAndOptionalLlm(question, history = []) {
  const retrieval = await retrieveRelevantChunks(question, history);
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();

  const retrievedContext = retrieval.retrieved
    .map((chunk) => `[${chunk.category} — ${chunk.title}]\n${JSON.stringify(chunk.content, null, 2)}`)
    .join('\n\n');

  const systemInstruction =
    `You are "Ask Abinaya", an intelligent, accurate portfolio assistant for Abinaya S.\n` +
    `RULES:\n` +
    `1. Answer ONLY from the retrieved verified knowledge base context below. Never invent skills, dates, companies, metrics, or project contributions.\n` +
    `2. If the information is not present in the retrieved context, honestly say that the portfolio does not contain that information.\n` +
    `3. For OIL-TWIN AI, clearly note it is a collaborative team project and never claim sole ownership.\n` +
    `4. Be natural, concise, friendly, and use bullet points (•) when listing multiple skills, certifications, or projects. Avoid repeating generic introductions in every response.\n` +
    `5. Handle follow-up questions using the conversation history.\n\n` +
    `RETRIEVED VERIFIED CONTEXT:\n${retrievedContext}`;

  if (geminiKey) {
    try {
      const contents = [
        ...history.slice(-6).map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: String(m.content || '') }],
        })),
        { role: 'user', parts: [{ text: question }] },
      ];

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents,
            generationConfig: { temperature: 0.25, maxOutputTokens: 500 },
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return {
            reply: text.trim().replace(/\*\*/g, ''),
            mode: 'llm-gemini-rag',
            llmConfigured: true,
            sources: retrieval.retrieved.map((c) => c.id),
          };
        }
      }
    } catch (err) {
      console.warn('Gemini RAG call failed, falling back to RAG KB composer:', err.message);
    }
  }

  if (openaiKey) {
    try {
      const messages = [
        { role: 'system', content: systemInstruction },
        ...history.slice(-6).map((m) => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: String(m.content || ''),
        })),
        { role: 'user', content: question },
      ];

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages,
          temperature: 0.25,
          max_tokens: 500,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content;
        if (text) {
          return {
            reply: text.trim().replace(/\*\*/g, ''),
            mode: 'llm-openai-rag',
            llmConfigured: true,
            sources: retrieval.retrieved.map((c) => c.id),
          };
        }
      }
    } catch (err) {
      console.warn('OpenAI RAG call failed, falling back to RAG KB composer:', err.message);
    }
  }

  return {
    reply: composeGroundedRagAnswer(question, retrieval),
    mode: 'rag-kb-fallback',
    llmConfigured: Boolean(geminiKey || openaiKey),
    missingConfig: Boolean(geminiKey || openaiKey)
      ? undefined
      : 'No external LLM API key (GEMINI_API_KEY or OPENAI_API_KEY) is configured on the server; answering via verified RAG Knowledge Base retrieval.',
    sources: retrieval.retrieved.map((c) => c.id),
  };
}
