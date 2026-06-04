export function formatDate(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (isNaN(d)) return '-';
  return d.toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function daysDiff(dateStr) {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  if (isNaN(target)) return null;
  return Math.floor((today - target) / (1000 * 60 * 60 * 24));
}

export function isOverdue(deadlineStr, completionDate) {
  if (completionDate) return false;
  const diff = daysDiff(deadlineStr);
  return diff !== null && diff > 0;
}

export function formatTimestamp(date) {
  return date.toLocaleString('th-TH', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}
