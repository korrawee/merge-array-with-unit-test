import { merge } from "./merge";

function main(): void {
  const collection1 = [9, 7, 5, 3];
  const collection2 = [0, 2, 4, 6];
  const collection3 = [1, 8, 10];

  console.log("Input collection_1 (desc):", collection1);
  console.log("Input collection_2 (asc):", collection2);
  console.log("Input collection_3 (asc):", collection3);

  const merged = merge(collection1, collection2, collection3);

  console.log("\nMerged result:", merged);
}

main();
