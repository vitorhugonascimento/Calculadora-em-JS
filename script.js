let numeroSalvo = null;
let operador = null;
let novaEntrada = false;

function adicionarNaTela(valor) {
  const tela = document.getElementById("tela");

  if (novaEntrada) {
    tela.value = valor;
    novaEntrada = false;
  } else {
    tela.value += valor;
  }
}

function limparTela() {
  document.getElementById("tela").value = "";
  numeroSalvo = null;
  operador = null;
  novaEntrada = false;
}

function guardarOperacao(op) {
  const tela = document.getElementById("tela");

  if (tela.value === "") return;

  numeroSalvo = parseFloat(tela.value);
  operador = op;
  novaEntrada = true;
}

function calcular() {
  const tela = document.getElementById("tela");

  if (numeroSalvo === null || operador === null || tela.value === "") return;

  const segundoNumero = parseFloat(tela.value);
  let resultado;

  switch (operador) {
    case "+":
      resultado = numeroSalvo + segundoNumero;
      break;
    case "-":
      resultado = numeroSalvo - segundoNumero;
      break;
    case "*":
      resultado = numeroSalvo * segundoNumero;
      break;
    case "/":
      resultado = segundoNumero !== 0 ? numeroSalvo / segundoNumero : "Erro";
      break;
    default:
      resultado = "Erro";
  }

  tela.value = resultado;
  numeroSalvo = null;
  operador = null;
  novaEntrada = true;
}
