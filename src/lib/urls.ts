export function chemin(page = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return page ? `${base}/${page}/` : `${base}/`;
}
