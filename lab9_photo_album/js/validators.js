function validateName(value) {
  const name = String(value ?? "").trim();
  if (name.length === 0) return { valid: false, message: "Нэрээ оруулна уу." };
  if (name.length < 2 || name.length > 50) {
    return { valid: false, message: "Нэр 2–50 тэмдэгт байх ёстой." };
  }
  if (/\d/.test(name)) {
    return { valid: false, message: "Нэр тоо агуулж болохгүй." };
  }
  return { valid: true, message: "" };
}

function validateEmail(value) {
  const email = String(value ?? "").trim();
  if (!email) return { valid: false, message: "Имэйл хаягаа оруулна уу." };
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return { valid: false, message: "Имэйлээ name@example.com хэлбэрээр оруулна уу." };
  }
  return { valid: true, message: "" };
}

function validatePassword(value) {
  const password = String(value ?? "");
  if (!password) return { valid: false, message: "Нууц үгээ оруулна уу." };
  if (password.length < 8) {
    return { valid: false, message: "Нууц үг дор хаяж 8 тэмдэгт байх ёстой." };
  }
  if (/\s/.test(password)) {
    return { valid: false, message: "Нууц үг зай агуулж болохгүй." };
  }
  if (!/[A-Za-zА-Яа-яЁёӨөҮү]/u.test(password) || !/\d/.test(password)) {
    return { valid: false, message: "Нууц үг үсэг болон тоо хоёуланг агуулна." };
  }
  return { valid: true, message: "" };
}

function validateMessage(value) {
  const message = String(value ?? "").trim();
  if (!message) return { valid: false, message: "Санал хүсэлтээ бичнэ үү." };
  if (message.length < 10 || message.length > 500) {
    return { valid: false, message: "Мессеж 10–500 тэмдэгт байх ёстой." };
  }
  return { valid: true, message: "" };
}
