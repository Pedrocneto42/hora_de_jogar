// =========================================
// 01 - Dados iniciais dos produtos
// O array produtos guarda os itens do catálogo.
// =========================================

let produtos = [
    {
        id: 1,
        nome: "Quebra-cabeça da cidade",
        categoria: "Quebra-cabeças",
        faixaEtaria: "A partir de 8 anos",
        preco: 40,
        desconto: 25
    },
    {
        id: 2,
        nome: "Quebra-cabeça da natureza",
        categoria: "Quebra-cabeças",
        faixaEtaria: "A partir de 10 anos",
        preco: 60,
        desconto: 10
    },
    {
        id: 3,
        nome: "Trilha de aventuras",
        categoria: "Tabuleiro",
        faixaEtaria: "A partir de 12 anos",
        preco: 80,
        desconto: 20
    },
    {
        id: 4,
        nome: "Baralho de desafios",
        categoria: "Cartas",
        faixaEtaria: "A partir de 10 anos",
        preco: 20,
        desconto: 0
    }
];

// =========================================
// 02 - Seleção dos elementos do HTML
// querySelector conecta o JavaScript aos elementos do HTML.
// O símbolo # indica que estamos selecionando pelo ID.
// =========================================

// Catálogo e contadores
const listaProdutos = document.querySelector("#listaProdutos");
const totalCadastrado = document.querySelector("#totalCadastrado");
const totalExibido = document.querySelector("#totalExibido");
const totalQuebraCabecas = document.querySelector("#totalQuebraCabecas");

// Busca e filtro
const busca = document.querySelector("#busca");
const filtroCategoria = document.querySelector("#filtroCategoria");

// Formulário
const formProduto = document.querySelector("#formProduto");
const nome = document.querySelector("#nome");
const categoria = document.querySelector("#categoria");
const faixaEtaria = document.querySelector("#faixaEtaria");
const preco = document.querySelector("#preco");
const desconto = document.querySelector("#desconto");

// Mensagens de validação
const erroNome = document.querySelector("#erroNome");
const erroCategoria = document.querySelector("#erroCategoria");
const erroFaixaEtaria = document.querySelector("#erroFaixaEtaria");
const erroPreco = document.querySelector("#erroPreco");
const erroDesconto = document.querySelector("#erroDesconto");

// Controle do formulário
const painelFormulario = document.querySelector("#painelFormulario");
const botaoFormulario = document.querySelector("#botaoFormulario");
const tituloFormulario = document.querySelector("#tituloFormulario");
const botaoSalvar = document.querySelector("#botaoSalvar");
const botaoCancelar = document.querySelector("#botaoCancelar");

// Mensagens do sistema
const mensagem = document.querySelector("#mensagem");
const semResultados = document.querySelector("#semResultados");

// Modal de exclusão
const modalExcluir = document.querySelector("#modalExcluir");
const nomeProdutoExcluir = document.querySelector("#nomeProdutoExcluir");
const botaoConfirmarExclusao = document.querySelector("#botaoConfirmarExclusao");

// =========================================
// 03 - Variáveis de controle
// Guardam o próximo ID e identificam os produtos em edição ou aguardando exclusão.
// =========================================

let proximoId = 5;
let idEmEdicao = null;
let idParaExcluir = null;

// =========================================
// 04 - Funções de cálculo e formatação
// =========================================

// Calcula o preço final depois de aplicar o desconto.
function calcularPrecoFinal(preco, desconto) {
    return preco - (preco * desconto / 100);
}

// Formata um número como moeda brasileira.
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// =========================================
// 05 - Exibição dos produtos
// Cria os cards e atualiza o catálogo.
// =========================================

function mostrarProdutos(itens) {
    // Apaga os cards anteriores para desenhar a lista atualizada.
    listaProdutos.textContent = "";

    for (const produto of itens) {
        // Cria a coluna responsiva do Bootstrap.
        const coluna = document.createElement("div");
        coluna.className = "col-12 col-md-6 col-lg-3";

        // Cria o card do produto.
        const card = document.createElement("div");
        card.className = "card h-100 shadow-sm";

        // Cria o corpo do card.
        const corpo = document.createElement("div");
        corpo.className = "card-body d-flex flex-column";

        // Categoria
        const categoriaProduto = document.createElement("p");
        categoriaProduto.className = "categoria-produto";
        categoriaProduto.textContent = produto.categoria;

        // Nome
        const titulo = document.createElement("h3");
        titulo.className = "card-title h5";
        titulo.textContent = produto.nome;

        // Faixa etária
        const idade = document.createElement("p");
        idade.className = "card-text";
        idade.textContent = produto.faixaEtaria;

        // Preço original
        const precoOriginal = document.createElement("p");
        precoOriginal.className = "preco-original mb-1";
        precoOriginal.textContent = formatarMoeda(produto.preco);

        // Desconto
        const descontoProduto = document.createElement("p");
        descontoProduto.className = "desconto-produto mb-1";
        descontoProduto.textContent = produto.desconto + "% de desconto";

        // Preço final
        const precoFinal = document.createElement("p");
        precoFinal.className = "preco-final";
        precoFinal.textContent = formatarMoeda(
            calcularPrecoFinal(produto.preco, produto.desconto)
        );

        // Área dos botões
        const botoes = document.createElement("div");
        botoes.className = "d-flex flex-wrap gap-2 mt-auto";

        // Botão editar
        const botaoEditar = document.createElement("button");
        botaoEditar.type = "button";
        botaoEditar.className = "btn btn-warning flex-fill";
        botaoEditar.textContent = "Editar";
        botaoEditar.addEventListener("click", function () {
            editarProduto(produto.id);
        });

        // Botão excluir
        const botaoExcluir = document.createElement("button");
        botaoExcluir.type = "button";
        botaoExcluir.className = "btn btn-danger flex-fill";
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.addEventListener("click", function () {
            excluirProduto(produto.id);
        });

        // Adiciona os botões.
        botoes.append(botaoEditar, botaoExcluir);

        // Adiciona as informações ao corpo do card.
        corpo.append(
            categoriaProduto,
            titulo,
            idade,
            precoOriginal,
            descontoProduto,
            precoFinal,
            botoes
        );

        // Monta o card completo.
        card.append(corpo);
        coluna.append(card);
        listaProdutos.append(coluna);
    }

    // Verifica se existem produtos para exibir.
    if (itens.length === 0) {
        semResultados.classList.remove("d-none");
    } else {
        semResultados.classList.add("d-none");
    }

    atualizarContadores(itens);
}

// =========================================
// 06 - Contadores de produtos
// Atualiza os totais apresentados na página.
// =========================================

function atualizarContadores(itens) {
    totalCadastrado.textContent = produtos.length;
    totalExibido.textContent = itens.length;

    let quantidadeQuebraCabecas = 0;

    for (const produto of produtos) {
        if (produto.categoria === "Quebra-cabeças") {
            quantidadeQuebraCabecas++;
        }
    }

    totalQuebraCabecas.textContent = quantidadeQuebraCabecas;
}

// =========================================
// 07 - Controle do formulário
// Alterna entre mostrar e esconder o formulário.
// =========================================

botaoFormulario.addEventListener("click", function () {
    if (painelFormulario.classList.contains("d-none")) {
        painelFormulario.classList.remove("d-none");
        botaoFormulario.textContent = "Ocultar formulário";
        botaoFormulario.setAttribute("aria-expanded", "true");
        nome.focus();
    } else {
        painelFormulario.classList.add("d-none");
        botaoFormulario.textContent = "Mostrar formulário";
        botaoFormulario.setAttribute("aria-expanded", "false");
    }
});

// =========================================
// 08 - Inicialização do catálogo
// Exibe os produtos assim que a página é carregada.
// =========================================

mostrarProdutos(produtos);

// =========================================
// 09 - Validação do formulário
// Verifica se os dados preenchidos são válidos.
// =========================================

// Marca o campo como inválido e mostra a mensagem de erro.
function mostrarErro(campo, elementoErro, texto) {
    campo.classList.add("is-invalid");
    elementoErro.textContent = texto;
}

// Remove as marcações e mensagens de erro.
function limparErros() {
    nome.classList.remove("is-invalid");
    categoria.classList.remove("is-invalid");
    faixaEtaria.classList.remove("is-invalid");
    preco.classList.remove("is-invalid");
    desconto.classList.remove("is-invalid");

    erroNome.textContent = "";
    erroCategoria.textContent = "";
    erroFaixaEtaria.textContent = "";
    erroPreco.textContent = "";
    erroDesconto.textContent = "";
}

// Verifica todos os campos e retorna true se estiverem corretos.
function validarFormulario() {
    limparErros();

    let valido = true;

    // Validação do nome
    if (nome.value.trim().length < 2) {
        mostrarErro(nome, erroNome, "Informe um nome com pelo menos dois caracteres.");
        valido = false;
    }

    // Validação da categoria
    if (
        categoria.value !== "Quebra-cabeças" &&
        categoria.value !== "Tabuleiro" &&
        categoria.value !== "Cartas"
    ) {
        mostrarErro(categoria, erroCategoria, "Selecione uma categoria válida.");
        valido = false;
    }

    // Validação da faixa etária
    if (faixaEtaria.value.trim().length < 2) {
        mostrarErro(faixaEtaria, erroFaixaEtaria, "Informe uma faixa etária válida.");
        valido = false;
    }

    // Validação do preço
    if (
        preco.value.trim() === "" ||
        !Number.isFinite(Number(preco.value)) ||
        Number(preco.value) < 0
    ) {
        mostrarErro(preco, erroPreco, "Informe um preço maior ou igual a zero.");
        valido = false;
    }

    // Validação do desconto
    if (
        desconto.value.trim() === "" ||
        !Number.isFinite(Number(desconto.value)) ||
        Number(desconto.value) < 0 ||
        Number(desconto.value) > 100
    ) {
        mostrarErro(desconto, erroDesconto, "Informe um desconto entre 0 e 100.");
        valido = false;
    }

    return valido;
}

// =========================================
// 10 - Mensagens do sistema
// Mostra alertas de sucesso ou outros avisos.
// =========================================

function mostrarMensagem(texto, tipo) {
    mensagem.className = "alert alert-" + tipo;
    mensagem.textContent = texto;
}

// =========================================
// 11 - Cadastro de produtos
// Cadastra novos produtos ou atualiza os existentes.
// =========================================

formProduto.addEventListener("submit", function (evento) {
    // Impede que a página seja recarregada ao enviar o formulário.
    evento.preventDefault();

    if (validarFormulario() === false) {
        return;
    }

    // Verifica se é um novo cadastro.
    if (idEmEdicao === null) {
        const novoProduto = {
            id: proximoId,
            nome: nome.value.trim(),
            categoria: categoria.value,
            faixaEtaria: faixaEtaria.value.trim(),
            preco: Number(preco.value),
            desconto: Number(desconto.value)
        };

        produtos.push(novoProduto);
        proximoId++;

        mostrarMensagem("Produto cadastrado com sucesso!", "success");
    } else {
        // Atualiza os dados do produto que está sendo editado.
        for (const produto of produtos) {
            if (produto.id === idEmEdicao) {
                produto.nome = nome.value.trim();
                produto.categoria = categoria.value;
                produto.faixaEtaria = faixaEtaria.value.trim();
                produto.preco = Number(preco.value);
                produto.desconto = Number(desconto.value);
            }
        }

        mostrarMensagem("Produto atualizado com sucesso!", "success");
    }

    mostrarProdutos(filtrarProdutos());
    limparFormulario();
});

// =========================================
// 12 - Busca e filtro de produtos
// Filtra os produtos pelo nome e pela categoria.
// =========================================

function filtrarProdutos() {
    const textoBusca = busca.value.trim().toLowerCase();
    const categoriaSelecionada = filtroCategoria.value;

    const produtosFiltrados = produtos.filter(function (produto) {
        const nomeCorresponde = produto.nome.toLowerCase().includes(textoBusca);

        const categoriaCorresponde =
            categoriaSelecionada === "" ||
            produto.categoria === categoriaSelecionada;

        return nomeCorresponde && categoriaCorresponde;
    });

    return produtosFiltrados;
}

// Atualiza o catálogo enquanto o usuário digita.
busca.addEventListener("input", function () {
    mostrarProdutos(filtrarProdutos());
});

// Atualiza o catálogo quando a categoria selecionada muda.
filtroCategoria.addEventListener("change", function () {
    mostrarProdutos(filtrarProdutos());
});

// =========================================
// 13 - Edição de produtos
// Preenche o formulário com os dados do produto escolhido.
// =========================================

function editarProduto(id) {
    for (const produto of produtos) {
        if (produto.id === id) {
            idEmEdicao = id;

            nome.value = produto.nome;
            categoria.value = produto.categoria;
            faixaEtaria.value = produto.faixaEtaria;
            preco.value = produto.preco;
            desconto.value = produto.desconto;

            painelFormulario.classList.remove("d-none");

            tituloFormulario.textContent = "Editar produto";
            botaoSalvar.textContent = "Salvar alterações";

            botaoCancelar.classList.remove("d-none");

            botaoFormulario.textContent = "Ocultar formulário";
            botaoFormulario.setAttribute("aria-expanded", "true");

            nome.focus();
        }
    }
}

// =========================================
// 14 - Limpeza e cancelamento da edição
// Restaura o formulário ao estado inicial.
// =========================================

function limparFormulario() {
    idEmEdicao = null;

    formProduto.reset();
    limparErros();

    tituloFormulario.textContent = "Cadastrar produto";
    botaoSalvar.textContent = "Cadastrar produto";

    botaoCancelar.classList.add("d-none");

    nome.focus();
}

// Cancela a edição e restaura o formulário.
botaoCancelar.addEventListener("click", function () {
    limparFormulario();
});

// =========================================
// 15 - Exclusão de produtos
// Solicita confirmação antes de remover um produto.
// =========================================

const modalConfirmacao = new bootstrap.Modal(modalExcluir);

// Guarda o ID do produto escolhido e abre o modal de confirmação.
function excluirProduto(id) {
    for (const produto of produtos) {
        if (produto.id === id) {
            idParaExcluir = id;
            nomeProdutoExcluir.textContent = produto.nome;
            modalConfirmacao.show();
        }
    }
}

// Remove o produto somente depois da confirmação.
botaoConfirmarExclusao.addEventListener("click", function () {
    if (idParaExcluir === null) {
        return;
    }

    produtos = produtos.filter(function (produto) {
        return produto.id !== idParaExcluir;
    });

    if (idEmEdicao === idParaExcluir) {
        limparFormulario();
    }

    idParaExcluir = null;

    modalConfirmacao.hide();
    mostrarProdutos(filtrarProdutos());

    mostrarMensagem("Produto excluído com sucesso!", "success");
});