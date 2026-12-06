const form = document.getElementById("formulario");

function mostrarErro(id, mensagem) {
  const input = document.getElementById(id);
  const span = input.parentElement.querySelector(".erro");

  span.textContent = mensagem;
  input.classList.toggle("invalido", mensagem !== "");

  return mensagem === "";
}

function validarTelefone() {
  const v = document.getElementById("telefone").value.replace(/[\s()-]/g, "");
  const ok = /^\d{10,11}$/.test(v);

  return mostrarErro("telefone", ok ? "" : "Insira um número de telefone válido");
}
function validarEmail() {
  const v = document.getElementById("email").value.trim();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  return mostrarErro("email", ok ? "" : "Insira um e-mail válido");
}