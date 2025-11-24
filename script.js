let container = document.querySelector(".card-container")
let campoBusca = document.querySelector("input[type='text']");
let dados = []

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();

    const termoBusca = campoBusca.value.toLowerCase();

    const dadosFiltrados = dados.filter(dado => {
        const nome = dado.nome.toLowerCase();
        const descricao = dado.descricao.toLowerCase();
        return nome.includes(termoBusca) || descricao.includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    container.innerHTML = "";
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank" class="btn"}>Saiba mais</a>`;
        container.appendChild(article);
    }
}
