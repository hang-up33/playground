function isAlnum(ch) {
  return (ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9');
}

export function slugify(text) {
  const lower = text.toLowerCase();
  let out = '';
  let pendingHyphen = false;
  for (const ch of lower) {
    if (isAlnum(ch)) {
      if (pendingHyphen && out.length > 0) out += '-';
      pendingHyphen = false;
      out += ch;
    } else {
      pendingHyphen = true;
    }
  }
  return out;
}
