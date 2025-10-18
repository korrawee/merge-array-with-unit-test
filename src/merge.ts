export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const result: number[] = [];

  // all collections walk in same direction
  let i = collection_1.length - 1; // walk backwards to expose ascending order
  let j = 0;
  let k = 0;

  while (i >= 0 || j < collection_2.length || k < collection_3.length) {
    const nextFromFirst = i >= 0 ? collection_1[i] : Number.POSITIVE_INFINITY;
    const nextFromSecond = j < collection_2.length ? collection_2[j] : Number.POSITIVE_INFINITY;
    const nextFromThird = k < collection_3.length ? collection_3[k] : Number.POSITIVE_INFINITY;

    const consumeFirst =
      nextFromFirst <= nextFromSecond && nextFromFirst <= nextFromThird;
      
    const consumeSecond =
      nextFromSecond <= nextFromFirst && nextFromSecond <= nextFromThird;

    if (consumeFirst) {
      result.push(nextFromFirst);
      i -= 1;
    } else if (consumeSecond) {
      result.push(nextFromSecond);
      j += 1;
    } else {
      result.push(nextFromThird);
      k += 1;
    }
  }

  return result;
}
