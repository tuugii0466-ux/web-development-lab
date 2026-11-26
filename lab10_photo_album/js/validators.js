function validateName(value) {
  const name = String(value ?? "").trim();
  if (name.length < 2 || name.length > 50) return { valid: false, message: "Нэр 2–50 тэмдэгт байх ёстой." };
  if (/\d/.test(name)) return { valid: false, message: "Нэр тоо агуулж болохгүй." };
  return { valid: true, message: "" };
}
function validateEmail(value) {
  const email = String(value ?? "").trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? { valid: true, message: "" }
    : { valid: false, message: "Имэйл name@example.com хэлбэртэй байна." };
}
function validatePassword(value) {
  const password = String(value ?? "");
  const valid = password.length >= 8 && !/\s/.test(password) &&
    /[A-Za-zА-Яа-яЁёӨөҮү]/u.test(password) && /\d/.test(password);
  return valid
    ? { valid: true, message: "" }
    : { valid: false, message: "8+ тэмдэгт, зайгүй, үсэг болон тоо агуулна." };
}
function validateMessage(value) {
  const message = String(value ?? "").trim();
  return message.length >= 10 && message.length <= 500
    ? { valid: true, message: "" }
    : { valid: false, message: "Мессеж 10–500 тэмдэгт байх ёстой." };
}
