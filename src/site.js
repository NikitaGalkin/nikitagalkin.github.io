export function sitePath(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export function languagePath(locale, path = '') {
  return sitePath(`${locale === 'en' ? 'en/' : ''}${path}`);
}

export const contact = {
  email: 'nik.gals01@gmail.com',
  telegram: 'https://t.me/NIxklag',
  github: 'https://github.com/NikitaGalkin',
};
