export function findLongestWord(words) {
  let mapped = words.map(w => ({
    mot: w,
    longueur: w.length
  }));

  let longest = mapped.reduce((a, b) =>
    a.longueur > b.longueur ? a : b
  );

  return longest;
}
