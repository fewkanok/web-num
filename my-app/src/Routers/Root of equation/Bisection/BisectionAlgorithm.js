import { evaluate } from "mathjs";
export function calculateBisection(fxString, xr, xl,er) {

  let xm = 0;
  let xmOld = 0;
  let error = 1;

  const f = (x) => evaluate(fxString, { x }); 

  if (f(xl) * f(xr) >= 0) {
    return { error: "f(xl) and f(xr) do not bracket the root." };
  }

  let iterations = [];

  do {
    xm = (xl + xr) / 2;
    const fxm = f(xm);
    const fxr = f(xr);

    iterations.push({
      xl,
      xr,
      xm,
      fxm,
      error: error.toFixed(6),
    });

    if (fxm * fxr < 0) {
      xl = xm;
    } else {
      xr = xm;
    }

    error = Math.abs((xm - xmOld) / xm);
    xmOld = xm;
  } while (error > er);

  return {
    root: parseFloat(xm.toFixed(6)),
    iterations,
  };
}
