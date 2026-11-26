function sumTo(n) {
  if (!Number.isInteger(n) || n < 1) return 0;
  return (n * (n + 1)) / 2;
}

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) return null;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function fizzBuzz(n) {
  if (!Number.isInteger(n) || n < 1) return [];
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(i);
  }
  return result;
}

function countVowels(text) {
  const vowels = "aeiouAEIOUаэиоөүАЭИОӨҮ";
  return [...String(text)].filter(char => vowels.includes(char)).length;
}

function isPalindrome(text) {
  const normalized = String(text).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  return normalized === [...normalized].reverse().join("");
}

function maxOf(...numbers) {
  if (numbers.length === 0) return null;
  if (!numbers.every(Number.isFinite)) return null;
  return Math.max(...numbers);
}

function digitSum(number) {
  if (!Number.isFinite(number)) return null;
  return Math.abs(Math.trunc(number))
    .toString()
    .split("")
    .reduce((sum, digit) => sum + Number(digit), 0);
}

console.log("=== algorithms.js тест ===");
console.table([
  { function: "sumTo(5)", result: sumTo(5) },
  { function: "factorial(5)", result: factorial(5) },
  { function: "isPrime(7)", result: isPrime(7) },
  { function: "fizzBuzz(5)", result: fizzBuzz(5).join(", ") },
  { function: 'countVowels("Сайн уу")', result: countVowels("Сайн уу") },
  { function: 'isPalindrome("Level")', result: isPalindrome("Level") },
  { function: "maxOf(4, 9, 2)", result: maxOf(4, 9, 2) },
  { function: "digitSum(1234)", result: digitSum(1234) }
]);
