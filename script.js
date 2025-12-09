// ========================================
// Atividade Final - E-commerce com API
// Desenvolvido por: Vitória Mendes Rodrigues
// ========================================

document.addEventListener("DOMContentLoaded", inicializarAplicacao);

function inicializarAplicacao() {
  iniciarRelogio();
  configurarTema();
  configurarCarrinho();
  carregarProdutosDaAPI();
}

// ========================================
// 1) DATA E HORA EM TEMPO REAL
// ========================================

function iniciarRelogio() {
  const campoDataHora = document.getElementById("data-hora-atual");
  if (!campoDataHora) return;

  function atualizarDataHora() {
    const agora = new Date().toLocaleString("pt-BR", {
      dateStyle: "full",
      timeStyle: "short",
    });
    campoDataHora.textContent = `Agora: ${agora}`;
  }

  atualizarDataHora();
  setInterval(atualizarDataHora, 1000);
}

// ========================================
// 2) ADICIONAR AO CARRINHO + CONTADOR
// (USANDO DELEGAÇÃO DE EVENTO)
// ========================================

function configurarCarrinho() {
  const contador = document.getElementById("contador-carrinho");
  if (!contador) return;

  let totalItens = 0;

  document.addEventListener("click", (evento) => {
    const botao = evento.target.closest(".botao--adicionar-carrinho");
    if (!botao) return;

    const confirmou = confirm("Deseja adicionar este produto ao carrinho?");
    if (!confirmou) return;

    totalItens += 1;
    contador.textContent = String(totalItens);
  });
}

// ========================================
// 3) TEMA CLARO / ESCURO
// ========================================

function configurarTema() {
  const botaoTema = document.getElementById("botao-tema");
  const corpo = document.body;

  if (!botaoTema) return;

  botaoTema.addEventListener("click", () => {
    const temaEscuroAtivo = corpo.classList.toggle("tema-escuro");
    botaoTema.textContent = temaEscuroAtivo ? "☀️ Tema Claro" : "🌙 Tema Escuro";
  });
}

// ========================================
// 4) CONSUMO DE API (Fake Store API)
// ========================================

async function carregarProdutosDaAPI() {
  const containerProdutosApi = document.getElementById("produtos-api");
  if (!containerProdutosApi) return;

  try {
    const resposta = await fetch("https://fakestoreapi.com/products");
    if (!resposta.ok) {
      throw new Error("Erro na resposta da API");
    }

    const listaProdutos = await resposta.json();

    listaProdutos.forEach((produto) => {
      const card = criarCardDeProdutoDaApi(produto);
      containerProdutosApi.appendChild(card);
    });
  } catch (erro) {
    console.error("Erro ao carregar produtos da API:", erro);
    containerProdutosApi.innerHTML =
      "<p>Não foi possível carregar os produtos no momento.</p>";
  }
}

function criarCardDeProdutoDaApi(produto) {
  const card = document.createElement("article");
  card.classList.add("produto-card");

  const descricaoCurta =
    produto.description && produto.description.length > 100
      ? `${produto.description.substring(0, 100)}...`
      : produto.description;

  card.innerHTML = `
    <img
      src="${produto.image}"
      alt="${produto.title}"
      class="produto-card__imagem"
    />
    <div class="produto-card__conteudo">
      <h3>${produto.title}</h3>
      <p>${descricaoCurta}</p>
      <p class="produto-card__preco">R$ ${produto.price}</p>
      <button class="botao botao--secundario botao--adicionar-carrinho">
        Adicionar ao carrinho
      </button>
    </div>
  `;

  return card;
}

/*
========================================
Reflexão sobre Clean Code neste projeto
========================================

1. Nomes claros:
   - Funções como inicializarAplicacao, iniciarRelogio, configurarCarrinho,
     configurarTema, carregarProdutosDaAPI e criarCardDeProdutoDaApi
     descrevem bem o que cada parte faz.
   - Variáveis como campoDataHora, totalItens, containerProdutosApi e
     listaProdutos facilitam a leitura do código.

2. Funções pequenas e com responsabilidade única:
   - Cada função cuida de uma tarefa específica: relógio, tema, carrinho,
     consumo da API ou criação de card de produto.

3. Separação de responsabilidades:
   - Lógica de interface, regras de negócio (contador, tema) e comunicação
     com a API foram separadas em funções diferentes.

4. Comentários curtos e úteis:
   - Comentários foram usados apenas para explicar blocos de código e seções,
     evitando comentários desnecessários linha a linha.

5. Legibilidade:
   - Código identado, organizado por seções e com espaçamento adequado.

Possíveis melhorias futuras:
   - Extrair a URL da API para uma constante de configuração.
   - Exibir mensagens visuais mais amigáveis em caso de erro na API.
   - Salvar o estado do carrinho no localStorage para manter os itens
     ao recarregar a página.
*/
