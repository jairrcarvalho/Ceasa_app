
const botoesCategorias = document.querySelectorAll(".categoria-card");

const modalOverlay = document.querySelector("#modal-overlay");
const modalProdutos = document.querySelector("#modal-produtos");
const modalTitulo = document.querySelector("#modal-titulo");
const modalConteudo = document.querySelector("#modal-conteudo");
const botaoFechar = document.querySelector("#botao-fechar");

const detalhesCategorias = document.querySelectorAll(".categoria-detalhes");


function abrirModal(nomeCategoria) {
    // Atualiza o título da janela
    modalTitulo.textContent = nomeCategoria;

    // Esconde os detalhes de todas as categorias
    detalhesCategorias.forEach((detalhes) => {
        detalhes.hidden = true;
    });

    // Mostra somente os produtos da categoria selecionada
    const detalhesSelecionados = document.querySelector(
        `[data-detalhes="${nomeCategoria}"]`
    );

    if (detalhesSelecionados) {
        detalhesSelecionados.hidden = false;
    }

    // Exibe a janela
    modalOverlay.style.display = "flex";

    modalOverlay.style.position = "fixed";
    modalOverlay.style.inset = "0";
    modalOverlay.style.backgroundColor = "rgba(0, 0, 0, 0.45)";
    modalOverlay.style.zIndex = "1000";
    modalOverlay.style.alignItems = "flex-end";
    modalOverlay.style.justifyContent = "center";

    modalProdutos.style.backgroundColor = "#ffffff";
    modalProdutos.style.width = "100%";
    modalProdutos.style.maxWidth = "600px";
    modalProdutos.style.maxHeight = "80vh";
    modalProdutos.style.overflow = "hidden";
    modalProdutos.style.borderRadius = "20px 20px 0 0";
    modalProdutos.style.display = "flex";
    modalProdutos.style.flexDirection = "column";

    modalConteudo.style.overflowY = "auto";
    modalConteudo.style.padding = "20px";

    modalProdutos.setAttribute("aria-hidden", "false");
}


function fecharModal() {
    modalOverlay.style.display = "none";

    modalProdutos.setAttribute("aria-hidden", "true");
}


// Clique em uma categoria
botoesCategorias.forEach((botao) => {
    botao.addEventListener("click", () => {
        const nomeCategoria = botao.dataset.categoria;

        abrirModal(nomeCategoria);
    });
});


// Clique no botão de fechar
botaoFechar.addEventListener("click", fecharModal);


// Clique fora da janela
modalOverlay.addEventListener("click", (evento) => {
    if (evento.target === modalOverlay) {
        fecharModal();
    }
});


// Fechar usando a tecla ESC
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        fecharModal();
    }
});
