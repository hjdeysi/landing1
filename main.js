
const form = document.querySelector(".form");

form.addEventListener("submit", (event) => {
  event.preventDefault(); 

  const emailInput = form.querySelector('input[type="email"]');
  const passwordInput = form.querySelector('input[type="password"]');
  const confirmPasswordInput = form.querySelectorAll(
    'input[type="password"]'
  )[1];
  const allInputs = form.querySelectorAll("input");

  let isValid = true;


  allInputs.forEach((input) => {
    if (input.value.trim() === "") {
      isValid = false;
      input.classList.add("error");
    } else {
      input.classList.remove("error");
    }
  });

  if (!emailInput.value.includes("@")) {
    isValid = false;
    emailInput.classList.add("error");
    alert("Por favor, ingresa un correo válido con '@'.");
  } else {
    emailInput.classList.remove("error");
  }

  if (passwordInput.value !== confirmPasswordInput.value) {
    isValid = false;
    passwordInput.classList.add("error");
    confirmPasswordInput.classList.add("error");
    alert("Las contraseñas no coinciden.");
  } else {
    passwordInput.classList.remove("error");
    confirmPasswordInput.classList.remove("error");
  }

  if (isValid) {
    alert("Formulario enviado correctamente.");
    form.submit();
  }
});
