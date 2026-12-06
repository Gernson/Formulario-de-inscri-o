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
function cpfValido(cpf) {
  if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) return false;

  for (let t = 9; t < 11; t++) {
    let soma = 0;

    for (let i = 0; i < t; i++) {
      soma += Number(cpf[i]) * (t + 1 - i);
    }

    const digito = ((soma * 10) % 11) % 10;

    if (digito !== Number(cpf[t])) return false;
  }

  return true;
}

function validarCpf() {
  const v = document.getElementById("cpf").value.replace(/[.\-\s]/g, "");

  return mostrarErro("cpf", cpfValido(v) ? "" : "Insira um CPF válido");
}
