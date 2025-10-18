import { merge } from "../src/merge";

function isAscending(values: number[]): boolean {
  for (let index = 1; index < values.length; index += 1) {
    if (values[index - 1] > values[index]) {
      return false;
    }
  }
  return true;
}

describe("merge", () => {
  it("combines arrays into a single ascending sequence", () => {
    const collection1 = [9, 7, 5, 3];
    const collection2 = [0, 2, 4, 6];
    const collection3 = [1, 8, 10];

    const result = merge(collection1, collection2, collection3);

    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(isAscending(result)).toBe(true);
    expect(collection1).toEqual([9, 7, 5, 3]);
    expect(collection2).toEqual([0, 2, 4, 6]);
    expect(collection3).toEqual([1, 8, 10]);
  });

  it("handles duplicated and negative values", () => {
    const result = merge([5, 3, 3, -1], [-4, 0, 2], [-2, -2, 4]);

    expect(result).toEqual([-4, -2, -2, -1, 0, 2, 3, 3, 4, 5]);
    expect(isAscending(result)).toBe(true);
  });

  it("works when some collections are empty", () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([3, 1], [], [])).toEqual([1, 3]);
    expect(merge([], [0, 10], [5])).toEqual([0, 5, 10]);
  });
});
