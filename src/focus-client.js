import { copy, projects } from './content.js';
import {
  caseParagraphsFor, caseSectionOrderFor, defaultFocus, focusChangeEvent, focusModes,
  peopleSkillsFor, projectOrderFor, projectSummaryFor, projectTagsFor, readFocus,
  skillOrderFor, skillTagsFor, skillTitleFor, tagText,
} from './focus.js';
import { resumePath } from './resume-path.js';
import { nextProjectSlug } from './project-navigation.js';
import { languagePath, sitePath } from './site.js';

const locale = document.documentElement.lang === 'en' ? 'en' : 'ru';
const otherLocale = locale === 'ru' ? 'en' : 'ru';
const buttons = [...document.querySelectorAll('[data-focus-option]')];
const projectBySlug = new Map(projects.map(project => [project.slug, project]));
let renderedFocus = defaultFocus;

function localizedNode(text) {
  if (text.ru === text.en) return document.createTextNode(text[locale]);

  const wrapper = document.createElement('span');
  wrapper.className = 'localized-text';
  const visible = document.createElement('span');
  visible.textContent = text[locale];
  const spacing = document.createElement('span');
  spacing.className = 'locale-spacing';
  spacing.textContent = text[otherLocale];
  spacing.lang = otherLocale;
  spacing.setAttribute('aria-hidden', 'true');
  wrapper.append(visible, spacing);
  return wrapper;
}

function localizedElement(tag, text) {
  const element = document.createElement(tag);
  element.append(localizedNode(text));
  return element;
}

function updateTags(list, tags) {
  const items = tags.map(tag => {
    const item = document.createElement('li');
    item.textContent = tagText(tag)[locale];
    return item;
  });
  list.replaceChildren(...items);
}

function tagList(tags) {
  const list = document.createElement('ul');
  list.className = 'tags';
  list.setAttribute('role', 'list');
  updateTags(list, tags);
  return list;
}

function updateProjectTags(container, tagSet) {
  if (!tagSet.groups) {
    container.replaceChildren(tagList(tagSet.tags));
    return;
  }

  const list = document.createElement('dl');
  list.className = 'tag-groups';
  for (const { label, tags } of tagSet.groups) {
    const group = document.createElement('div');
    const name = localizedElement('dt', { ru: copy.ru[label], en: copy.en[label] });
    const entries = document.createElement('dd');
    entries.append(tagList(tags));
    group.append(name, entries);
    list.append(group);
  }
  container.replaceChildren(list);
}

function reorder(container, attribute, order) {
  const items = [...container.children].filter(element => element.hasAttribute(attribute));
  if (items.every((item, index) => item.getAttribute(attribute) === order[index])) return;

  const byId = new Map(items.map(item => [item.getAttribute(attribute), item]));
  const anchor = items.at(-1)?.nextElementSibling ?? null;
  for (const id of order) container.insertBefore(byId.get(id), anchor);
}

function updateHome(mode, projectOrder) {
  document.querySelector('[data-focus-headline]').textContent = mode.headline[locale];
  for (const field of ['intro', 'contact']) {
    document.querySelector(`[data-focus-${field}]`).replaceChildren(localizedNode(mode[field]));
  }
  updateTags(document.querySelector('[data-focus-hero-tags] .tags'), mode.heroTags);

  const grid = document.querySelector('[data-focus-project-grid]');
  reorder(grid, 'data-focus-project', projectOrder);
  for (const card of grid.children) {
    const project = projectBySlug.get(card.dataset.focusProject);
    card.querySelector('[data-focus-summary]').replaceChildren(localizedNode(projectSummaryFor(project, mode)));
    updateProjectTags(card.querySelector('[data-focus-tags]'), projectTagsFor(project, mode));
  }

  const skills = document.querySelector('[data-focus-skills]');
  reorder(skills, 'data-focus-skill', skillOrderFor(mode));
  for (const panel of skills.querySelectorAll('[data-focus-skill]')) {
    const field = panel.dataset.focusSkill;
    panel.querySelector('[data-focus-skill-title]').replaceChildren(localizedNode(skillTitleFor(field, mode)));
    const list = panel.querySelector('ul');
    if (field === 'people') {
      list.replaceChildren(...peopleSkillsFor(mode).map(text => localizedElement('li', text)));
    } else {
      updateTags(list, skillTagsFor(field, mode));
    }
  }
}

function updateCase(page, mode, projectOrder) {
  const project = projectBySlug.get(page.dataset.focusCase);
  page.querySelector('[data-focus-summary]')?.replaceChildren(localizedNode(projectSummaryFor(project, mode)));
  updateProjectTags(page.querySelector('[data-focus-tags]'), projectTagsFor(project, mode, true));

  const body = page.querySelector('[data-focus-case-body]');
  reorder(body, 'data-focus-case-section', caseSectionOrderFor(project, mode));
  for (const section of body.querySelectorAll('[data-focus-case-section]')) {
    const paragraphs = caseParagraphsFor(project, section.dataset.focusCaseSection, mode);
    section.querySelector('[data-focus-case-copy]').replaceChildren(...paragraphs.map(text => localizedElement('p', text)));
  }

  const nextSlug = nextProjectSlug(project.slug, projectOrder);
  const next = projectBySlug.get(nextSlug);
  const link = page.querySelector('[data-focus-next]');
  link.href = languagePath(locale, `projects/${nextSlug}/`);
  link.querySelector('[data-focus-next-title]').replaceChildren(localizedNode({ ru: next.ru.title, en: next.en.title }));
}

function updateLinks(address, focus) {
  for (const link of document.querySelectorAll('a[data-focus-link]')) {
    const target = new URL(link.href);
    if (target.pathname === address.pathname && target.hash) target.search = address.search;

    if (address.searchParams.has('focus')) target.searchParams.set('focus', focus);
    else target.searchParams.delete('focus');
    link.setAttribute('href', `${target.pathname}${target.search}${target.hash}`);
  }
}

function applyFocus() {
  const address = new URL(window.location.href);
  const focus = readFocus(address.search);

  if (focus !== renderedFocus) {
    const mode = focusModes[focus];
    const projectOrder = projectOrderFor(mode);
    const page = document.querySelector('[data-focus-case]');

    if (buttons.length) {
      updateHome(mode, projectOrder);
      document.querySelector('[data-resume-download]').href = sitePath(resumePath(locale, focus));
    }
    if (page) updateCase(page, mode, projectOrder);
    for (const menu of document.querySelectorAll('[data-focus-project-menu]')) {
      reorder(menu, 'data-focus-project', projectOrder);
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.focusOption === focus));
    }
    renderedFocus = focus;
  }

  updateLinks(address, focus);
}

for (const button of buttons) {
  button.addEventListener('click', () => {
    const address = new URL(window.location.href);
    if (address.searchParams.get('focus') === button.dataset.focusOption) return;

    address.searchParams.set('focus', button.dataset.focusOption);
    history.pushState(history.state, '', address);
    applyFocus();
    window.dispatchEvent(new Event(focusChangeEvent));
  });
}

window.addEventListener('popstate', applyFocus);
window.addEventListener('pageshow', event => { if (event.persisted) applyFocus(); });
applyFocus();
