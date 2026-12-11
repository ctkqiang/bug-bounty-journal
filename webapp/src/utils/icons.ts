const BRAND_ICONS = new Set([
  'fa-android',
  'fa-php',
  'fa-python',
  'fa-golang',
  'fa-rust',
  'fa-java',
  'fa-js',
  'fa-dart-lang',
  'fa-vuejs',
  'fa-docker',
  'fa-aws',
  'fa-google',
  'fa-github',
  'fa-weixin',
  'fa-apple',
  'fa-linux'
])

/**
 * Normalizes bare FontAwesome icon names (e.g. "fa-android" or "fa-user-lock")
 * to full FontAwesome 6 class strings ("fab fa-android" / "fas fa-user-lock").
 */
export function formatFaIcon(icon?: string, fallback = 'fas fa-shield-halved'): string {
  if (!icon) return fallback
  const trimmed = icon.trim()
  if (/^(fas|far|fab|fa-solid|fa-regular|fa-brands)\s+/.test(trimmed)) {
    return trimmed
  }
  const token = trimmed.startsWith('fa-') ? trimmed : `fa-${trimmed}`
  if (BRAND_ICONS.has(token)) {
    return `fab ${token}`
  }
  return `fas ${token}`
}
