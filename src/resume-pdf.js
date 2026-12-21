import { createRequire } from 'node:module';
import { buffer } from 'node:stream/consumers';
import { PDFDocument } from 'pdfkit';
import { copy, projects } from './content.js';
import { focusModes, projectOrderFor, tagText } from './focus.js';
import { contact, languagePath } from './site.js';

const require = createRequire(import.meta.url);
const regular = require.resolve('@expo-google-fonts/noto-sans/400Regular/NotoSans_400Regular.ttf');
const bold = require.resolve('@expo-google-fonts/noto-sans/700Bold/NotoSans_700Bold.ttf');

const labels = {
  ru: { profile: 'Профиль', experience: 'Опыт и проекты', portfolio: 'Портфолио', resume: 'Резюме' },
  en: { profile: 'Profile', experience: 'Experience and projects', portfolio: 'Portfolio', resume: 'Résumé' },
};

const toolsByFocus = {
  overview: ['C++', 'Blueprints', 'Jira / Confluence'],
  production: ['Agile', 'Scrum', 'Kanban', 'Unreal Engine 5'],
  management: ['Agile', 'Scrum', 'Kanban'],
  development: ['Git', 'Angular', 'React'],
  design: ['C++', 'Blueprints'],
};

const highlights = {
  'the-invaders': {
    ru: 'У подрядчика The Invaders разрабатываю Цифровой двойник Москвы и презентационные системы для мэра. Вёл веб-платформу на Angular и перешёл на позицию Middle Developer менее чем за полгода.',
    en: 'At contractor The Invaders, I develop Moscow’s Digital Twin and presentation systems for the mayor. I owned the Angular web platform and progressed to a mid-level role in under six months.',
  },
  'international-experience': {
    ru: 'Подготовил сборку Цифрового двойника Москвы для GITEX GLOBAL 2026 в Дубае, исправлял ошибки на месте и поддерживал демонстрации.',
    en: 'Prepared Moscow’s Digital Twin build for GITEX GLOBAL 2026 in Dubai, fixed on-site issues, and supported live demos.',
  },
  'out-of-bounds': {
    ru: 'Веду дорожную карту и задачи в Jira, планирую работу с учётом загрузки и рисков. По внутренним данным команда выполнила план 11 спринтов подряд.',
    en: 'Maintain the roadmap and Jira backlog, planning around team capacity and risks. Internal tracking recorded delivery of all planned work over 11 consecutive sprints.',
  },
  'mts-digital': {
    ru: 'В составе команды занял первое место во внутреннем конкурсе магистратуры НИУ ВШЭ. Предложили модель оценки готовности инженеров к изменениям.',
    en: 'My team placed first in an internal HSE master’s course competition with a model for assessing engineers’ readiness for change.',
  },
  'unreal-dissertation': {
    ru: 'Разрабатывал модуль генерации 2D-карт уровней по текстовому описанию для плагина UE5. Исследовал его применение в левел-дизайне.',
    en: 'Developed a UE5 plugin module that generates 2D level maps from text and researched how it could fit into level design workflows.',
  },
};

const technicalJoyride = {
  ru: 'Разрабатываю игровые подсистемы на C++ и Blueprints в UE5: передвижение и анимацию персонажа, оружие, боевые взаимодействия и здоровье.',
  en: 'Develop gameplay systems in UE5 using C++ and Blueprints, including character locomotion, animation, weapons, combat interactions and health.',
};

const palette = {
  ink: '#182432',
  secondary: '#465669',
  accent: '#285583',
  rule: '#C9D4DF',
};

function section(pdf, title) {
  pdf.moveDown(0.45);
  pdf.font(bold).fontSize(13).fillColor(palette.accent).text(title);
  const { left, right } = pdf.page.margins;
  const y = pdf.y + 2;
  pdf.moveTo(left, y).lineTo(pdf.page.width - right, y).lineWidth(0.55).strokeColor(palette.rule).stroke();
  pdf.y = y + 5;
  pdf.font(regular).fontSize(10.5).fillColor(palette.ink);
}

function contacts(pdf, portfolio, text) {
  const links = [
    [contact.email, `mailto:${contact.email}`],
    ['Telegram', contact.telegram],
    ['GitHub', contact.github],
  ];
  pdf.font(regular).fontSize(10.5).fillColor(palette.accent);
  const y = pdf.y;
  let x = pdf.x;
  for (const [label, href] of links) {
    pdf.text(label, x, y, { link: href, underline: true, lineBreak: false });
    x += pdf.widthOfString(label) + 18;
  }
  pdf.x = pdf.page.margins.left;
  pdf.y = y + pdf.currentLineHeight(true) + 2;
  pdf.text(`${text.portfolio} · ${portfolio.host}`, { link: portfolio.href, underline: true });
}

function projectEntry(pdf, project, highlight, locale, portfolio) {
  const item = project[locale];
  const caseUrl = new URL(languagePath(locale, `projects/${project.slug}/`), portfolio);
  caseUrl.search = portfolio.search;
  const start = project.timeline[0]?.date;
  const date = typeof start === 'string' ? start : start?.[locale];
  const period = project.timeline[1]?.current
    ? `${date} - ${copy[locale].casePresent}`
    : date ? `${date} · ${item.type}` : item.type;

  pdf.font(bold).fontSize(12).fillColor(palette.ink).text(item.title, { link: caseUrl.href });
  pdf.font(regular).fontSize(9.5).fillColor(palette.secondary).text(period);
  pdf.fontSize(10.5).fillColor(palette.ink).text(highlight);
  pdf.moveDown(0.28);
}

export async function createResume(locale, focus, portfolio) {
  const t = copy[locale];
  const text = labels[locale];
  const mode = focusModes[focus];
  const portraitSize = 164;
  const pdf = new PDFDocument({
    size: 'A4',
    margins: { top: 30, right: 43, bottom: 30, left: 43 },
    bufferPages: true,
    lang: locale,
    info: { Title: `${t.name} · ${mode.headline[locale]}`, Author: t.name, Subject: text.resume },
  });

  const { top, right, left } = pdf.page.margins;
  const portraitX = pdf.page.width - right - portraitSize;
  const headingWidth = portraitX - left - 18;

  pdf.font(bold).fontSize(31).fillColor(palette.ink).text(t.name, { width: headingWidth });
  pdf.fontSize(15).fillColor(palette.accent).text(mode.headline[locale], { width: headingWidth, paragraphGap: 5 });
  pdf.font(regular).fontSize(10.5).fillColor(palette.secondary).text(t.location, { width: headingWidth, paragraphGap: 4 });
  contacts(pdf, portfolio, text);
  pdf.image('src/assets/resume-portrait.jpg', portraitX, top, { width: portraitSize });
  pdf.y = Math.max(pdf.y, top + portraitSize);

  section(pdf, text.profile);
  pdf.text(mode.intro[locale], { lineGap: 1 });

  section(pdf, text.experience);
  const technical = focus === 'development' || focus === 'design';
  for (const slug of projectOrderFor(mode)) {
    const highlight = technical && slug === 'out-of-bounds' ? technicalJoyride : highlights[slug];
    if (highlight) {
      projectEntry(pdf, projects.find(project => project.slug === slug), highlight[locale], locale, portfolio);
    }
  }

  section(pdf, t.skills);
  const skills = [...new Set([...mode.heroTags, ...toolsByFocus[focus]])];
  pdf.text(skills.map(tag => tagText(tag)[locale]).join(' · '), { paragraphGap: 4, lineBreak: 'whitespace' });
  pdf.text(t.languagesList.map(([language, level]) => `${language} (${level})`).join(' · '));

  section(pdf, t.education);
  pdf.font(bold).fontSize(11).text(t.school, { paragraphGap: 2 });
  pdf.font(regular).fontSize(10.5);
  for (const [years, degree, program] of [...t.degrees].reverse()) {
    pdf.text(`${years} · ${program} (${degree})`);
  }

  if (pdf.bufferedPageRange().count !== 1) {
    throw new Error(`The ${locale}/${focus} résumé must fit on one A4 page.`);
  }

  const result = buffer(pdf);
  pdf.end();
  return result;
}
