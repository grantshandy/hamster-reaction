import type { FaceExpressions } from "face-api.js";

const expressions = [
  { expression: "angry", count: 8 },
  { expression: "disgusted", count: 6 },
  { expression: "fearful", count: 7 },
];

export const calculateUrl = (expression: FaceExpressions): string => {
  const list = expression.asSortedArray();
  const first = list[0].expression;

  for (const exp of expressions) {
    if (first == exp.expression) {
      const idx = calculateLinearExpressionIndex(
        list.map((a) => a.probability),
        exp.count,
      );

      return `${first}/${idx}.jpg`;
    }
  }

  return `${first}/${list[1].expression}.jpg`;
};

// TODO:
const calculateLinearExpressionIndex = (
  scores: number[],
  count: number,
): number => {
  return 1;
};
