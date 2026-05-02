// BASE DE DADOS (JSON)
const data = {
    produtos: [

        {
            id: 1,
            nome: "iPhone 15",
            preco: 6500,
            categoria: "Celulares",
            imagem: "img/iphone15.png",
            descricao: "Smartphone Apple de última geração.",
            emEstoque: true
        },

        {
            id: 2,
            nome: "Notebook Dell",
            preco: 4200,
            categoria: "Notebooks",
            imagem: "img/notebook.png",
            descricao: "Notebook ideal para estudos e trabalho.",
            emEstoque: true
        },

        {
            id: 3,
            nome: "Mouse Gamer",
            preco: 180,
            categoria: "Acessórios",
            imagem: "img/mouse.png",
            descricao: "Mouse RGB com alta precisão.",
            emEstoque: true
        },

        {
            id: 4,
            nome: "PlayStation 5",
            preco: 4500,
            categoria: "Games",
            imagem: "img/playstation5.png",
            descricao: "Console de nova geração.",
            emEstoque: false
        },

        {
            id: 5,
            nome: "Teclado Mecânico",
            preco: 350,
            categoria: "Acessórios",
            imagem: "img/teclado.png",
            descricao: "Teclado com switches mecânicos.",
            emEstoque: true
        },

        {
            id: 6,
            nome: "Samsung Galaxy S24",
            preco: 5200,
            categoria: "Celulares",
            imagem: "img/samsung.png",
            descricao: "Celular Android premium.",
            emEstoque: true
        },

        {
            id: 7,
            nome: "Notebook Lenovo",
            preco: 3900,
            categoria: "Notebooks",
            imagem: "img/notebookLenovo.png",
            descricao: "Notebook leve e rápido.",
            emEstoque: true
        },

        {
            id: 8,
            nome: "Controle Xbox",
            preco: 420,
            categoria: "Games",
            imagem: "img/controle.png",
            descricao: "Controle sem fio para Xbox.",
            emEstoque: false
        }

    ]
};


// SELEÇÃO DE ELEMENTOS (DOM)

// getElementById
const productList = document.getElementById("product-list");
const productDetails = document.getElementById("product-details");

// querySelector
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const btnRender = document.querySelector("#btnRender");


// FORMATAR PREÇO
function formatPrice(preco) {

    return "R$ " + preco.toFixed(2);

}


// CRIAR CARD
function createProductCard(produto) {

    // Card
    const card = document.createElement("div");

    card.classList.add("card");

    // setAttribute
    card.setAttribute("data-id", produto.id);

    // style
    card.style.border = "1px solid #ccc";
    card.style.padding = "15px";
    card.style.borderRadius = "10px";
    card.style.width = "220px";
    card.style.backgroundColor = "#fff";

    // Imagem
    const imagem = document.createElement("img");

    imagem.setAttribute("src", produto.imagem);

    imagem.style.width = "100%";

    // Nome
    const nome = document.createElement("h2");

    nome.classList.add("card-title");

    nome.innerHTML = produto.nome;

    // Preço
    const preco = document.createElement("p");

    preco.innerHTML = formatPrice(produto.preco);

    // Categoria
    const categoria = document.createElement("p");

    categoria.innerHTML = produto.categoria;

    // Botão detalhes
    const btnDetalhes = document.createElement("button");

    btnDetalhes.innerHTML = "Ver detalhes";

    // Evento detalhes
    btnDetalhes.addEventListener("click", () => {

        console.log("clicou em detalhes");

        showProductDetails(produto);

    });

    // Botão destacar
    const btnDestacar = document.createElement("button");

    btnDestacar.innerHTML = "Destacar";

    // Evento destacar
    btnDestacar.addEventListener("click", () => {

        card.classList.toggle("highlight");

    });

    // Adicionando elementos no card
    card.appendChild(imagem);
    card.appendChild(nome);
    card.appendChild(preco);
    card.appendChild(categoria);
    card.appendChild(btnDetalhes);
    card.appendChild(btnDestacar);

    return card;
}


// RENDERIZAR PRODUTOS
function renderProducts(produtos) {

    // Limpa lista
    productList.innerHTML = "";

    produtos.forEach(produto => {

        const card = createProductCard(produto);

        productList.appendChild(card);

    });

    // querySelectorAll
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        console.log("Card ID:", card.getAttribute("data-id"));

    });

}


// RENDERIZAR CATEGORIAS
function renderCategories() {

    categorySelect.innerHTML = "";

    // Opção Todas
    const optionTodas = document.createElement("option");

    optionTodas.value = "Todas";

    optionTodas.innerHTML = "Todas";

    categorySelect.appendChild(optionTodas);

    // Categorias únicas
    const categorias = [];

    data.produtos.forEach(produto => {

        if (!categorias.includes(produto.categoria)) {

            categorias.push(produto.categoria);

        }

    });

    // Criando opções
    categorias.forEach(categoria => {

        const option = document.createElement("option");

        option.value = categoria;

        option.innerHTML = categoria;

        categorySelect.appendChild(option);

    });

}


// MOSTRAR DETALHES
function showProductDetails(produto) {

    productDetails.innerHTML = `
    
        <h2>${produto.nome}</h2>

        <p>
            <strong>Preço:</strong>
            ${formatPrice(produto.preco)}
        </p>

        <p>
            <strong>Categoria:</strong>
            ${produto.categoria}
        </p>

        <p>
            <strong>Estoque:</strong>
            ${produto.emEstoque ? "Disponível" : "Indisponível"}
        </p>

        <p>
            ${produto.descricao}
        </p>

    `;

}


// FILTRAR PRODUTOS
function filterProducts() {

    const textoBusca = searchInput.value.toLowerCase();

    const categoriaSelecionada = categorySelect.value;

    return data.produtos.filter(produto => {

        const nomeValido =
            produto.nome.toLowerCase().includes(textoBusca);

        const categoriaValida =
            categoriaSelecionada === "Todas" ||
            produto.categoria === categoriaSelecionada;

        return nomeValido && categoriaValida;

    });

}


// EVENTOS

// Busca digitando
searchInput.addEventListener("input", () => {

    const produtosFiltrados = filterProducts();

    renderProducts(produtosFiltrados);

});


// Mudança de categoria
categorySelect.addEventListener("change", () => {

    const produtosFiltrados = filterProducts();

    renderProducts(produtosFiltrados);

});


// Botão renderizar
btnRender.addEventListener("click", () => {

    const produtosFiltrados = filterProducts();

    renderProducts(produtosFiltrados);

});


// INICIAR
renderCategories();

renderProducts(data.produtos);

