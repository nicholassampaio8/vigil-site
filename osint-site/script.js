// Números fictícios para "Pessoas Online", "Total de Usuários" e "Visualizações Recentes"
let pessoasOnline = 800;
let totalUsuarios = 15200;
let visualizacoesRecentes = 1250;

// Função para atualizar números com animação
function atualizarNumeros() {
    // Atualiza o número de "Pessoas Online"
    let pessoasOnlineElement = document.getElementById("pessoas-online");
    pessoasOnline = Math.floor(Math.random() * 1000) + 700; // Número aleatório entre 700 e 1700
    pessoasOnlineElement.innerHTML = `<strong>${pessoasOnline}</strong> pessoas online`;

    // Atualiza o número de "Total de Usuários"
    let totalUsuariosElement = document.getElementById("total-users");
    totalUsuarios = Math.floor(Math.random() * 5000) + 15000; // Número aleatório entre 15,000 e 20,000
    totalUsuariosElement.innerHTML = `<strong>${totalUsuarios}</strong> usuários registrados`;

    // Atualiza o número de "Visualizações Recentes"
    let visualizacoesElement = document.getElementById("visualizacoes");
    visualizacoesRecentes = Math.floor(Math.random() * 2000) + 1000; // Número aleatório entre 1000 e 3000
    visualizacoesElement.innerHTML = `<strong>${visualizacoesRecentes}</strong> visualizações na última hora`;
}

// Chama a função a cada 3 segundos (3000ms)
setInterval(atualizarNumeros, 3000);