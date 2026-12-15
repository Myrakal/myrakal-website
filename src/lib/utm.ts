const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']

export function saveUtm(search: string) {
  try {
    const params = new URLSearchParams(search)
    for (const key of KEYS) {
      const value = params.get(key)
      if (value) sessionStorage.setItem(key, value)
    }
    const fbclid = params.get('fbclid')
    if (fbclid) {
      localStorage.setItem('fbclid', fbclid)
      localStorage.setItem('fbclid_at', String(Date.now()))
    }
  } catch {}
}

export function readFbclid() {
  try {
    return { fbclid: localStorage.getItem('fbclid') ?? '', fbclidAt: Number(localStorage.getItem('fbclid_at')) || 0 }
  } catch {
    return { fbclid: '', fbclidAt: 0 }
  }
}

export function readUtm(): Record<string, string> {
  try {
    return Object.fromEntries(KEYS.flatMap((key) => {
      const value = sessionStorage.getItem(key)
      return value ? [[key, value]] : []
    }))
  } catch {
    return {}
  }
}
