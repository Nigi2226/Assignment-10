const dateFormatter = new Intl.DateTimeFormat('en', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
});

export function formatDate(date) {
  if (!date) return '';
  try {
    return dateFormatter.format(new Date(date));
  } catch {
    return '';
  }
}

export function formatSummary(text, maxLength = 140) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trim()}…`;
}


