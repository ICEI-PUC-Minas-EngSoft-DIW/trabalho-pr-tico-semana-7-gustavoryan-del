var nome = prompt("Digite o seu nome : ");

var renda = prompt("Digite sua renda mensal: ");
while (isNaN(renda) || renda === "") {
    renda = prompt("Valor inválido! Digite sua renda mensal (apenas números):");
}
renda = Number(renda);

var despesa = prompt("Digite o número de despesas entre 1 e 5: ");
while (isNaN(despesa) || despesa === "") {
    despesa = prompt("Valor inválido! Digite a quantidade de despesas (apenas números):");
}
despesa = Number(despesa);

if (despesa < 1) {
    despesa = 1;
} else if (despesa > 5) {
    despesa = 5;
}

let soma_despesa = 0;

for (let i = 1; i <= despesa; i++) {
    var valor_despesa = prompt(`Digite o valor da despesa ${i}:`);
    
    while (isNaN(valor_despesa) || valor_despesa === "") {
        valor_despesa = prompt(`Valor inválido! Digite o valor da despesa ${i} novamente:`);
    }
    
    soma_despesa = soma_despesa + Number(valor_despesa);
}

var sobra = renda - soma_despesa;
var status;

if (soma_despesa > renda) {
    status = "⚠️ Atenção: você gastou mais do que ganhou.";
} else if (sobra >= 0.3 * renda) {
    status = "✅ Ótimo: boa margem de sobra.";
} else {
    status = "🙂 Ok: dá para melhorar a sobra.";
}

const resultado = `
--- RELATÓRIO FINAL ---
Nome: ${nome}
Renda: R$ ${renda.toFixed(2)}
Total de Despesas: R$ ${soma_despesa.toFixed(2)}
Sobra: R$ ${sobra.toFixed(2)}
------------------------
Status: ${status}
`;

alert(resultado);
console.log(resultado);