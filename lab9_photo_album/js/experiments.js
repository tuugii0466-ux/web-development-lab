const studentName = "Оюутан";
const studentAge = 20;
const isStudent = true;
const score = "95";

console.log("=== Хувьсагчийн төрлүүд ===");
console.table([
  { variable: "studentName", value: studentName, type: typeof studentName },
  { variable: "studentAge", value: studentAge, type: typeof studentAge },
  { variable: "isStudent", value: isStudent, type: typeof isStudent },
  { variable: "score", value: score, type: typeof score }
]);

console.log("=== Хөрвүүлэлт ===");
console.log("String -> Number:", Number(score), typeof Number(score));
console.log("Number -> String:", String(studentAge), typeof String(studentAge));
console.log("String -> Boolean:", Boolean("hello"), typeof Boolean("hello"));

console.log("=== Floating point туршилт ===");
console.log("0.1 + 0.2 =", 0.1 + 0.2);
console.log("0.1 + 0.2 === 0.3:", 0.1 + 0.2 === 0.3);
console.log("Зөв ойролцоо шалгалт:", Math.abs((0.1 + 0.2) - 0.3) < Number.EPSILON);
