function clamp(n, min, max) {
  if (min > max) throw new RangeError("min нь max-аас их байж болохгүй.");
  return Math.min(Math.max(n, min), max);
}

function average(...nums) {
  if (nums.length === 0) return 0;
  if (!nums.every(Number.isFinite)) throw new TypeError("Зөвхөн тоо оруулна уу.");
  return nums.reduce((sum, n) => sum + n, 0) / nums.length;
}

function greet(name = "Зочин") {
  return `Сайн байна уу, ${name}!`;
}

function makeCounter(start = 0) {
  let count = start;
  return function () {
    count += 1;
    return count;
  };
}

function applyN(fn, n, x) {
  if (!Number.isInteger(n) || n < 0) throw new RangeError("n нь 0 буюу эерэг бүхэл тоо байна.");
  let result = x;
  for (let i = 0; i < n; i++) result = fn(result);
  return result;
}

function compose(f, g) {
  return function (x) {
    return f(g(x));
  };
}

console.table([
  { test: "clamp(12, 0, 10)", result: clamp(12, 0, 10) },
  { test: "average(2, 4, 6)", result: average(2, 4, 6) },
  { test: 'greet("Бат")', result: greet("Бат") },
  { test: "makeCounter()", result: (() => { const c = makeCounter(); return `${c()}, ${c()}`; })() },
  { test: "applyN(x => x * 2, 3, 2)", result: applyN(x => x * 2, 3, 2) },
  { test: "compose(x => x + 1, x => x * 2)(5)", result: compose(x => x + 1, x => x * 2)(5) }
]);
