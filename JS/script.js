class IMC {
  constructor(peso, altura) {
    this.peso = peso;
    this.altura = altura;
  }

  calcular() {
    return this.peso / (this.altura ** 2);
  }

  categoria(imc) {
    if (imc < 18.5) return "Bajo peso <img src='images/flaco.webp' style='vertical-align: middle;' width='100'>" ;
    if (imc < 25) return "Normal <img src='images/normal.webp' style='vertical-align: middle;' width='100'>";
    if (imc < 30) return "Sobrepeso <img src='images/sobrepeso.avif' style='vertical-align: middle;' width='100'> ";
    return "Obesidad <img src='images/obecidad.jpg' style='vertical-align: middle;' width='100'>";
  }
}

document.getElementById("calcular").addEventListener("click", function()  {
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const resultadoDiv = document.getElementById("resultado");

  if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    resultadoDiv.innerHTML = alert ("Ingresa valores válidos.");
    return;
  }

  const persona = new IMC(peso, altura);
  const imc = persona.calcular();
  const categoria = persona.categoria(imc);

  resultadoDiv.innerHTML = `
    <p>Tu IMC ES DE: <strong>${imc.toFixed(2)}</strong></p>
    <p>Categoria: <strong>${categoria}</strong></p>
  `;
});
