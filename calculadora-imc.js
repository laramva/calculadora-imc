
/* Seleção dos elementos do DOM */


const inputPeso = document.getElementById("peso");
const inputAltura = document.getElementById("altura");
const btnCalcular = document.getElementById("btn-calcular");

const campoIMC = document.getElementById("resultado-imc");
const campoClassificacao = document.getElementById("resultado-classificacao");
const campoErro = document.getElementById("erro");


/* Evento principal: clique no botão */


btnCalcular.addEventListener("click", function () {

    // Remove vírgulas e converte para número
    const peso = Number(inputPeso.value.replace(",", "."));
    const altura = Number(inputAltura.value.replace(",", "."));

    /*Limpar mensagens anteriores*/
    campoErro.textContent = "";
    campoClassificacao.textContent = "--";
    campoClassificacao.className = "classificacao"; // reseta as classes de cor
    campoIMC.textContent = "--";

    /* Validação */

    if (!peso || !altura || peso <= 0 || altura <= 0) {
        campoErro.textContent = "Valores inválidos. Tente novamente.";
        return;
    }

    /* Cálculo do IMC */
    

    const imc = peso / (altura * altura);
    const imcFormatado = imc.toFixed(2);

    campoIMC.textContent = imcFormatado;

    /* Classificação */

    const classificacao = obterClassificacao(imc);

    campoClassificacao.textContent = classificacao.texto;
    campoClassificacao.classList.add(classificacao.classeCSS);
});



/* Função auxiliar: classificação */


function obterClassificacao(imc) {
    if (imc < 18.5) {
        return {
            texto: "Abaixo do peso",
            classeCSS: "alerta"
        };
    } 
    if (imc < 25) {
        return {
            texto: "Peso normal",
            classeCSS: "bom"
        };
    } 
    if (imc < 30) {
        return {
            texto: "Sobrepeso",
            classeCSS: "alerta"
        };
    }
    if (imc < 35) {
        return {
            texto: "Obesidade grau I",
            classeCSS: "ruim"
        };
    }
    if (imc < 40) {
        return {
            texto: "Obesidade grau II",
            classeCSS: "ruim"
        };
    }

    return {
        texto: "Obesidade grau III",
        classeCSS: "ruim"
    };
}
