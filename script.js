const form = document.getElementById("form-inscricao");

function mostrarErro(id, mensagem) {
  const input = document.getElementById(id);
  const span = input.parentElement.querySelector(".mensagem-erro");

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
function validarNascimento() {
  const v = document.getElementById("nascimento").value.trim();
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v);

  let msg = "";

  if (!m) {
    msg = "Insira a data no formato dd/mm/aaaa";
  } else {
    const [, dia, mes, ano] = m.map(Number);
    const data = new Date(ano, mes - 1, dia);

    if (
      data.getFullYear() !== ano ||
      data.getMonth() !== mes - 1 ||
      data.getDate() !== dia
    ) {
      msg = "Essa data não existe";
    } else if (data > new Date()) {
      msg = "A data não pode ser no futuro";
    }
  }

  return mostrarErro("nascimento", msg);
}
const campos = [
  { id: "nascimento", validar: validarNascimento },
  { id: "cpf", validar: validarCpf },
  { id: "email", validar: validarEmail },
  { id: "telefone", validar: validarTelefone }
];
campos.forEach ((campo) => {
  const input = document.getElementById(campo.id);
  input.addEventListener("input", campo.validar);
});
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const resultados = campos.map(campo => campo.validar());

  if (resultados.every(Boolean)) {
    alert("Inscrição realizada!");
  }
});