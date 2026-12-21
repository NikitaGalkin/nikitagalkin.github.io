const academicSequence = ['mts-digital', 'unreal-dissertation', 'academic-work'];

export function nextProjectSlug(slug, projectOrder) {
  const caseSequence = [
    ...projectOrder.filter(project => !academicSequence.includes(project)),
    ...academicSequence,
  ];
  return caseSequence[(caseSequence.indexOf(slug) + 1) % caseSequence.length];
}
