// Função para calcular a porcentagem do álbum
function calcularPorcentagem(total, coladas) {
    let porcentagem = (coladas / total) * 100;
    return porcentagem.toFixed(1);
}

// Função para calcular quantas figurinhas faltam
function calcularFaltantes(total, coladas) {
    let faltantes = total - coladas;
    return faltantes;
}

// Função que gera mensagem motivacional
function gerarStatusMensagem(porcentagem) {

    if (porcentagem < 50) {
        return "O álbum está no início, bora trocar!";
    }
    else if (porcentagem >= 50 && porcentagem < 100) {
        return "Falta pouco! Mais da metade já foi!";
    }
    else {
        return "ÁLBUM COMPLETO! Você é um mestre colecionador!";
    }
}

// DESAFIO EXTRA
// Função para calcular custo estimado
function calcularCustoEstimado(faltantes) {

    let pacotesNecessarios = Math.ceil(faltantes / 5);

    let custo = pacotesNecessarios * 5;

    return custo.toFixed(2);
}

// Função principal
function atualizarPainel() {

    // Captura os valores dos inputs
    let total = Number(document.getElementById("totalFigurinhas").value);

    let coladas = Number(document.getElementById("figurinhasColadas").value);

    let repetidas = Number(document.getElementById("figurinhasRepetidas").value);

    // Chamando as funções
    let porcentagem = calcularPorcentagem(total, coladas);

    let faltantes = calcularFaltantes(total, coladas);

    let mensagem = gerarStatusMensagem(porcentagem);

    let custoEstimado = calcularCustoEstimado(faltantes);

    // Exibindo resultados
    document.getElementById("resultado").innerHTML = `
        <p><strong>Progresso:</strong> ${porcentagem}%</p>

        <p><strong>Figurinhas faltantes:</strong> ${faltantes}</p>

        <p><strong>Figurinhas repetidas:</strong> ${repetidas}</p>

        <p><strong>Status:</strong> ${mensagem}</p>

        <p><strong>Custo estimado para completar:</strong> R$ ${custoEstimado}</p>
    `;
}