export function countOccurrences(arr) {
  return arr
    .flat()
    .reduce((acc, val) => {
      acc[val] = (acc[val] || 0) + 1;
      return acc;
    }, {});
}
