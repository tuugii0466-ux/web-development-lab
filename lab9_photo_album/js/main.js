document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("feedbackForm");
  const status = document.getElementById("formStatus");

  const fields = {
    name: { input: document.getElementById("name"), error: document.getElementById("nameError"), validate: validateName },
    email: { input: document.getElementById("email"), error: document.getElementById("emailError"), validate: validateEmail },
    password: { input: document.getElementById("password"), error: document.getElementById("passwordError"), validate: validatePassword },
    message: { input: document.getElementById("message"), error: document.getElementById("messageError"), validate: validateMessage }
  };

  function checkField(field) {
    const result = field.validate(field.input.value);
    field.error.textContent = result.message;
    field.input.classList.toggle("invalid", !result.valid);
    field.input.classList.toggle("valid", result.valid);
    field.input.setAttribute("aria-invalid", String(!result.valid));
    return result.valid;
  }

  Object.values(fields).forEach(field => {
    field.input.addEventListener("blur", () => checkField(field));
    field.input.addEventListener("input", () => {
      if (field.input.classList.contains("invalid") || field.input.classList.contains("valid")) {
        checkField(field);
      }
      status.textContent = "";
      status.className = "form-status";
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();

    const results = Object.values(fields).map(checkField);
    const isFormValid = results.every(Boolean);

    if (!isFormValid) {
      status.textContent = "Алдаатай талбаруудыг шалгаад дахин илгээнэ үү.";
      status.className = "form-status failure";
      const firstInvalid = Object.values(fields).find(field => !field.validate(field.input.value).valid);
      firstInvalid?.input.focus();
      return;
    }

    status.textContent = "Амжилттай! Таны санал хүсэлтийг хүлээн авлаа.";
    status.className = "form-status success";
    form.reset();
    Object.values(fields).forEach(field => {
      field.input.classList.remove("valid", "invalid");
      field.input.removeAttribute("aria-invalid");
      field.error.textContent = "";
    });
  });
});
