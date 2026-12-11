import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCES,
  INTEREST_AREAS,
  PERSONAL_INFO,
  PROJECTS,
  SKILLS,
} from '../data/portfolioData';

export interface FaqQuickTopic {
  id: string;
  label: string;
  question: string;
}

export const ASSISTANT_TOPICS: FaqQuickTopic[] = [
  { id: 'who', label: 'Who is Ananthika?', question: 'Who is Ananthika?' },
  { id: 'skills', label: 'What are her technical skills?', question: 'What are her technical skills?' },
  { id: 'routeiq', label: 'Tell me about RouteIQ.', question: 'Tell me about RouteIQ.' },
  { id: 'projects', label: 'What projects has she developed?', question: 'What projects has she developed?' },
  { id: 'internship', label: 'What is her internship experience?', question: 'What is her internship experience?' },
  { id: 'achievements', label: 'What are her hackathon achievements?', question: 'What are her hackathon achievements?' },
  { id: 'contact', label: 'How can I contact her?', question: 'How can I contact her?' },
];

export function answerPortfolioQuestion(input: string, previousContext = ''): string {
  const q = input.toLowerCase();
  const isFollowUp =
    q.includes('more') ||
    q.includes('detail') ||
    q.includes('else') ||
    q.includes('it') ||
    q.includes('that') ||
    q.includes('feature') ||
    q.includes('tell me more');

  const combined = isFollowUp && previousContext ? `${q} ${previousContext.toLowerCase()}` : q;

  if (
    combined.includes('who is') ||
    combined.includes('about') ||
    combined.includes('education') ||
    combined.includes('college') ||
    combined.includes('cgpa') ||
    combined.includes('degree') ||
    combined.includes('study') ||
    combined.includes('kpr')
  ) {
    return `${PERSONAL_INFO.name} is a ${PERSONAL_INFO.year} ${PERSONAL_INFO.role} at ${PERSONAL_INFO.college} in ${PERSONAL_INFO.location}, maintaining a CGPA of ${PERSONAL_INFO.cgpa}. Her focus areas include ${INTEREST_AREAS.map((i) => i.title).join(', ')}.`;
  }

  if (combined.includes('routeiq') || combined.includes('crowd') || combined.includes('transport')) {
    const routeIq = PROJECTS[0];
    return `${routeIq.title} (${routeIq.subtitle}) helps solve urban transit congestion with: ${routeIq.features.join(', ')}.`;
  }

  if (
    combined.includes('project') ||
    combined.includes('develop') ||
    combined.includes('chatbot') ||
    combined.includes('translat') ||
    combined.includes('build')
  ) {
    const list = PROJECTS.map((p) => `${p.title} (${p.subtitle})`).join('; ');
    return `Ananthika has developed: ${list}. Click any card in the Interactive Project Explorer to inspect its problem statement, solution, and features.`;
  }

  if (combined.includes('intern') || combined.includes('experience') || combined.includes('work')) {
    const exp = EXPERIENCES[0];
    return `During her experience as an ${exp.role}, Ananthika: ${exp.highlights.join(' ')}`;
  }

  if (
    combined.includes('certif') ||
    combined.includes('cisco') ||
    combined.includes('nse') ||
    combined.includes('matlab') ||
    combined.includes('firewall')
  ) {
    const certs = CERTIFICATIONS.map((c) => `${c.title} (${c.provider})`).join(', ');
    return `Her completed certifications include: ${certs}.`;
  }

  if (
    combined.includes('achiev') ||
    combined.includes('hack') ||
    combined.includes('award') ||
    combined.includes('finalist') ||
    combined.includes('ctf') ||
    combined.includes('capture') ||
    combined.includes('webvision') ||
    combined.includes('prompt-x') ||
    combined.includes('forage')
  ) {
    const items = ACHIEVEMENTS.map((a) =>
      a.distinction ? `${a.title} (${a.distinction})` : a.title
    ).join(', ');
    return `Her hackathon and competition achievements include: ${items}.`;
  }

  if (
    combined.includes('skill') ||
    combined.includes('tech') ||
    combined.includes('tool') ||
    combined.includes('python') ||
    combined.includes('java') ||
    combined.includes('ai') ||
    combined.includes('creative')
  ) {
    const programming = SKILLS.filter((s) => s.category === 'Programming')
      .map((s) => (s.levelNote === 'Learning' ? `${s.name} (Learning)` : s.name))
      .join(', ');
    const technical = SKILLS.filter((s) => s.category === 'Technical')
      .map((s) => s.name)
      .join(', ');
    const aiTools = SKILLS.filter((s) => s.category === 'AI Tools')
      .map((s) => s.name)
      .join(', ');
    const creative = SKILLS.filter((s) => s.category === 'Creative Tools')
      .map((s) => s.name)
      .join(', ');
    const other = SKILLS.filter((s) => s.category === 'Other')
      .map((s) => s.name)
      .join(', ');
    return `Technical & creative skills — Programming: ${programming}. Technical: ${technical}. AI Tools: ${aiTools}. Creative Tools: ${creative}. Other: ${other}.`;
  }

  if (
    combined.includes('contact') ||
    combined.includes('email') ||
    combined.includes('linkedin') ||
    combined.includes('github') ||
    combined.includes('hire') ||
    combined.includes('reach')
  ) {
    return `You can contact ${PERSONAL_INFO.name} via email at ${PERSONAL_INFO.email}, connect on LinkedIn (${PERSONAL_INFO.linkedin}), or view her GitHub (${PERSONAL_INFO.github}).`;
  }

  return `I answer questions strictly from ${PERSONAL_INFO.name}'s portfolio—try asking about who she is, her technical & AI skills, RouteIQ and other projects, her Artificial Intelligence internship, certifications, hackathon achievements, or how to contact her.`;
}
