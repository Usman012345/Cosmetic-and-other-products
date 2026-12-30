/**
 * Recursively resolves `{ en, it }` localized objects into the requested language string.
 */
export function localizeValue(value, lang = 'en') {
  const safeLang = lang === 'it' ? 'it' : 'en';

  if (Array.isArray(value)) {
    return value.map((item) => localizeValue(item, safeLang));
  }

  if (value && typeof value === 'object') {
    const keys = Object.keys(value);
    if (
      keys.length <= 3 &&
      Object.prototype.hasOwnProperty.call(value, 'en') &&
      Object.prototype.hasOwnProperty.call(value, 'it') &&
      (typeof value.en === 'string' || Array.isArray(value.en))
    ) {
      return value[safeLang] ?? value.en;
    }

    const result = {};
    for (const [k, v] of Object.entries(value)) {
      if (k === '__v') continue;
      result[k] = localizeValue(v, safeLang);
    }
    return result;
  }

  return value;
}

export function parseLang(rawLang) {
  return rawLang === 'it' ? 'it' : 'en';
}
