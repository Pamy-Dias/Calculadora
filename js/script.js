
const display = document.getElementById("display");
const botoes = document.querySelectorAll(".botoes button");

let expressao = "";

function atualizarVisor() {
    display.value = expressao || "0";
}

function calcular() {
    try {
        if (!expressao || !/^[0-9+\-*/.() ]+$/.test(expressao)) {
            return;
        }

        const resultado = Function(
            '"use strict"; return (' + expressao + ')'
        )();

        if (!Number.isFinite(resultado)) {
            throw new Error("Operação inválida");
        }

        expressao = String(Number(resultado.toPrecision(12)));
        atualizarVisor();

    } catch {
        display.value = "Erro";
        expressao = "";
    }
}

function adicionarValor(valor) {
    expressao += valor;
    atualizarVisor();
}

botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        const valor = botao.dataset.value;
        const acao = botao.dataset.action;

        if (acao === "clear") {
            expressao = "";
        } else if (acao === "delete") {
            expressao = expressao.slice(0, -1);
        } else if (acao === "calculate") {
            calcular();
            return;
        } else if (valor !== undefined) {
            adicionarValor(valor);
            return;
        }

        atualizarVisor();
    });
});

document.addEventListener("keydown", (evento) => {
    const tecla = evento.key;

    if (/^[0-9.]$/.test(tecla)) {
        adicionarValor(tecla);
    } 
    else if (["+", "-", "*", "/"].includes(tecla)) {
        adicionarValor(tecla);
    } 
    else if (tecla === "Enter" || tecla === "=") {
        evento.preventDefault();
        calcular();
    } 
    else if (tecla === "Backspace") {
        expressao = expressao.slice(0, -1);
        atualizarVisor();
    } 
    else if (tecla === "Escape") {
        expressao = "";
        atualizarVisor();
    }
});
