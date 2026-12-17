export function resumeSlug(locale, focus) {
  return `nikita-galkin-resume-${locale}-${focus}`;
}

export function resumePath(locale, focus) {
  return `resumes/${resumeSlug(locale, focus)}.pdf`;
}
