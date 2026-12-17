import { createRequire } from 'node:module';
import { buffer } from 'node:stream/consumers';
import { PDFDocument } from 'pdfkit';
import sharp from 'sharp';
import { copy, projects } from './content.js';
import { focusModes, projectOrderFor, projectSummaryFor, tagText } from './focus.js';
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
    ru: [
      'Разработал веб-платформу на Angular и отвечал за её развитие. Участвовал в разработке инструментов для работы с контентом UE5.',
      'Меньше чем за полгода перешёл на позицию Middle Developer. Отвечал за подготовку сборки для стенда на GITEX 2026 в Дубае.',
    ],
    en: [
      'Built and owned the Angular web platform and contributed to content tooling in UE5.',
      'Progressed to a mid-level developer role in under six months. Prepared the booth build for GITEX 2026 in Dubai.',
    ],
  },
  'out-of-bounds': {
    ru: [
      'Вёл дорожную карту и задачи в Jira, поддерживал документацию в Confluence. Планировал работу с учётом доступности команды и рисков.',
      'По внутренним данным проекта команда выполнила весь запланированный объём задач в 11 спринтах подряд.',
    ],
    en: [
      'Maintained the roadmap, Jira backlog, and Confluence documentation. Planned work around team capacity and risks.',
      'Internal project tracking recorded completion of all planned work over 11 consecutive sprints.',
    ],
  },
  'academic-work': {
    ru: [
      'Разрабатывал модуль генерации карт уровней по текстовому описанию для плагина UE5.',
      'В составе команды занял первое место во внутреннем конкурсе магистратуры НИУ ВШЭ по кейсу МТС Digital.',
    ],
    en: [
      'Developed a module for generating level maps from text descriptions as part of a UE5 plugin.',
      'My team placed first in an internal HSE master’s course competition for the MTS Digital case.',
    ],
  },
};

const palette = {
  ink: '#182432',
  secondary: '#465669',
  accent: '#285583',
  rule: '#C9D4DF',
};

function section(pdf, title) {
  pdf.moveDown(0.65);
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

function projectEntry(pdf, project, mode, locale, portfolio) {
  const item = project[locale];
  const caseUrl = new URL(languagePath(locale, `projects/${project.slug}/`), portfolio);
  caseUrl.search = portfolio.search;
  const start = project.timeline[0].date;
  const period = project.timeline[1]?.current
    ? `${typeof start === 'string' ? start : start[locale]} — ${copy[locale].casePresent}`
    : item.type;

  pdf.font(bold).fontSize(12).fillColor(palette.ink).text(item.title, { link: caseUrl.href });
  pdf.font(regular).fontSize(9.5).fillColor(palette.secondary).text(period);
  pdf.fontSize(10.5).fillColor(palette.ink);
  if (project.slug !== 'academic-work') {
    pdf.text(projectSummaryFor(project, mode)[locale], { paragraphGap: 2 });
  }
  pdf.list(highlights[project.slug][locale], { bulletRadius: 1.4, bulletIndent: 3, textIndent: 11 });
  pdf.moveDown(0.38);
}

export async function createResume(locale, focus, portfolio) {
  const t = copy[locale];
  const text = labels[locale];
  const mode = focusModes[focus];
  const portrait = await sharp('public/portrait.webp')
    .resize(400, 450, { position: 'north' })
    .extract({ left: 60, top: 28, width: 280, height: 320 })
    .jpeg({ quality: 85 })
    .toBuffer();
  const pdf = new PDFDocument({
    size: 'A4',
    margins: { top: 36, right: 43, bottom: 36, left: 43 },
    bufferPages: true,
    lang: locale,
    info: { Title: `${t.name} · ${mode.headline[locale]}`, Author: t.name, Subject: text.resume },
  });

  const { top, right, left } = pdf.page.margins;
  const portraitWidth = 112;
  const portraitHeight = 128;
  const portraitX = pdf.page.width - right - portraitWidth;
  const headingWidth = portraitX - left - 18;

  pdf.font(bold).fontSize(31).fillColor(palette.ink).text(t.name, { width: headingWidth });
  pdf.fontSize(15).fillColor(palette.accent).text(mode.headline[locale], { width: headingWidth, paragraphGap: 5 });
  pdf.font(regular).fontSize(10.5).fillColor(palette.secondary).text(t.location, { width: headingWidth, paragraphGap: 4 });
  contacts(pdf, portfolio, text);
  pdf.image(portrait, portraitX, top, { width: portraitWidth });
  pdf.y = Math.max(pdf.y, top + portraitHeight);

  section(pdf, text.profile);
  pdf.text(mode.intro[locale], { lineGap: 1 });

  section(pdf, text.experience);
  for (const slug of projectOrderFor(mode)) {
    projectEntry(pdf, projects.find(project => project.slug === slug), mode, locale, portfolio);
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
