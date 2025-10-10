import type { FaceExpressions } from "face-api.js";

const linearExpressions = [
  { expression: "angry", count: 8 },
  { expression: "disgusted", count: 6 },
  { expression: "fearful", count: 7 },
];

const SENSITIVITY = 4.0;
const BASELINE_BIAS = 0.05;

export const calculateUrl = (expression: FaceExpressions): string => {
  const list = expression.asSortedArray();
  const first = list[0].expression;

  for (const exp of linearExpressions) {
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

const calculateLinearExpressionIndex = (
  scores: number[],
  count: number,
): number => {
  if (!scores || scores.length === 0 || count < 1) {
    return count;
  }

  const topScore = scores[0];
  let secondScore = 0;

  if (scores.length >= 2) {
    secondScore = scores[1];
  }

  const difference = topScore - secondScore;
  const strongIndicator = Math.min(
    Math.max(0, (difference + BASELINE_BIAS) * SENSITIVITY),
    1,
  );

  const idx = Math.round(count - strongIndicator * (count - 1));
  return Math.min(Math.max(1, idx), count);
};
