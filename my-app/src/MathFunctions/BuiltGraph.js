import { evaluate } from 'mathjs';

export function generateGraphData(fx, xr, xl) {
  const points = 100;
  const step = (xr - xl) / (points - 1);
  const xValues = [];
  const yValues = [];

  for (let i = 0; i < points; i++) {
    const x = xl + step * i;
    xValues.push(x);

    try {
      const y = evaluate(fx, { x });
      yValues.push(y);
    } catch (error) {
      yValues.push(NaN);
    }
  }

  return {
    x: xValues,
    y: yValues,
  };
}
