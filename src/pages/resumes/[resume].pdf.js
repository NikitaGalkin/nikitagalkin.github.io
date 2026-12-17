import { copy } from '../../content.js';
import { defaultFocus, focusModes } from '../../focus.js';
import { resumeSlug } from '../../resume-path.js';
import { createResume } from '../../resume-pdf.js';
import { languagePath } from '../../site.js';

export function getStaticPaths() {
  return Object.keys(copy).flatMap(locale => Object.keys(focusModes).map(focus => ({
    params: { resume: resumeSlug(locale, focus) },
    props: { locale, focus },
  })));
}

export async function GET({ props: { locale, focus }, site }) {
  const portfolio = new URL(languagePath(locale), site ?? 'https://nikitagalkin.github.io/');
  if (focus !== defaultFocus) portfolio.searchParams.set('focus', focus);

  const pdf = await createResume(locale, focus, portfolio);
  return new Response(pdf, { headers: { 'Content-Type': 'application/pdf' } });
}
