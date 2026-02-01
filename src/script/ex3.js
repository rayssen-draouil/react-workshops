export function totalNotes(notes) {
  return notes
    .map(n => (n < 50 ? n + 15 : n))
    .filter(n => n > 50)
    .reduce((sum, n) => sum + n, 0);
}
