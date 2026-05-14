const isProd = process.env.NODE_ENV === 'production';
export const BASE_PATH = isProd ? '/Chua-Thanh-Than-Dang-Chua-Lanh-Noi-Dau-Mo-Coi' : '';

export function getAssetPath(path: string): string {
  if (path.startsWith('http')) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${cleanPath}`;
}
