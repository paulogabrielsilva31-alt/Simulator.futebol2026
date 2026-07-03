// Sistema de Abas (Navegação)
function openTab(tabName) {
    // Esconde todos os conteúdos
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.classList.remove('active');
    });

    // Remove a classe active dos botões
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Mostra a aba clicada
    document.getElementById(tabName).classList.add('active');
    event.currentTarget.classList.add('active');
}

// Dados simulados para a tabela de Pontos Corridos
const times = [
    { nome: "Time A", pts: 12, j: 4, v: 4, e: 0, d: 0, gp: 10, gc: 2 },
    { nome: "Time B", pts: 7, j: 4, v: 2, e: 1, d: 1, gp: 5, gc: 4 },
    { nome: "Time C", pts: 4, j: 4, v: 1, e: 1, d: 2, gp: 3, gc: 6 },
    { nome: "Time D", pts: 0, j: 4, v: 0, e: 0, d: 4, gp: 1, gc: 7 }
];

// Função para calcular o Saldo de Gols e ordenar a tabela
function carregarTabela() {
    const tbody = document.querySelector("#tabela-classificacao tbody");
    tbody.innerHTML = "";

    // Ordenar por pontos (do maior para o menor)
    times.sort((a, b) => b.pts - a.pts);

    times.forEach((time, index) => {
        const saldoGols = time.gp - time.gc;
        const linha = `
            <tr>
                <td>${index + 1}º</td>
                <td><strong>${time.nome}</strong></td>
                <td><strong>${time.pts}</strong></td>
                <td>${time.j}</td>
                <td>${time.v}</td>
                <td>${time.e}</td>
                <td>${time.d}</td>
                <td>${time.gp}</td>
                <td>${time.gc}</td>
                <td>${saldoGols}</td>
            </tr>
        `;
        tbody.innerHTML += linha;
    });
}

// Carregar a tabela automaticamente ao abrir o site
document.addEventListener("DOMContentLoaded", () => {
    carregarTabela();
});