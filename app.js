function parseDate(str) {
  const sep = str.includes('/') ? '/' : str.includes('-') ? '-' : null;
  if (!sep) return null;

  const [a, b, y] = str.split(sep).map(Number);
  if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(y)) return null;

  const day = sep === '-' ? a : b;
  const month = sep === '-' ? b : a;

  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  return `${dd}-${mm}-${y}`;
}

const filterDates = (arr) => arr.map(parseDate).filter(Boolean);

console.log(filterDates(['10-02-2022', 'тест', '11/12/2023', '00/13/2022', '41/12/2023']));

