// Exibir mensagem de boas-vindas quando o usuário entrar
document.addEventListener("DOMContentLoaded", () => {
  const hora = new Date().getHours();
  let saudacao = "";

  if (hora < 12) {
    saudacao = "Bom dia!";
  } else if (hora < 18) {
    saudacao = "Boa tarde!";
  } else {
    saudacao = "Boa noite!";
  }

  console.log(`${saudacao} Seja bem-vindo(a) à Cervejaria VTR 🍺`);
});

// Menu responsivo (para mobile)
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("nav");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("ativo");
  });
}

// Rolagem suave para as seções
const links = document.querySelectorAll("a[href^='#']");

links.forEach(link => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const targetId = link.getAttribute("href");
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 60,
        behavior: "smooth"
      });
    }
  });
});

// Modal simples para informações de produto
const produtos = document.querySelectorAll(".produto");
const modal = document.createElement("div");
modal.classList.add("modal");

modal.innerHTML = `
  <div class="modal-content">
    <span class="fechar">&times;</span>
    <div class="modal-body"></div>
  </div>
`;
document.body.appendChild(modal);

const modalBody = modal.querySelector(".modal-body");
const btnFechar = modal.querySelector(".fechar");

produtos.forEach(produto => {
  produto.addEventListener("click", () => {
    const nome = produto.querySelector("h3").textContent;
    const descricao = produto.querySelector("p").textContent;
    const preco = produto.querySelector("strong").textContent;
    const imagem = produto.querySelector("img").src;

    modalBody.innerHTML = `
      <img src="${imagem}" alt="${nome}" style="width:100%;border-radius:10px;margin-bottom:1em;">
      <h2>${nome}</h2>
      <p>${descricao}</p>
      <h3>${preco}</h3>
      <button class="btn-comprar">Adicionar ao Carrinho 🛒</button>
    `;

    modal.classList.add("ativo");
  });
});

btnFechar.addEventListener("click", () => {
  modal.classList.remove("ativo");
});

// Fechar modal ao clicar fora
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("ativo");
});

// Simulação de carrinho (alerta)
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-comprar")) {
    const nomeProduto = e.target.parentElement.querySelector("h2").textContent;
    alert(`🍻 ${nomeProduto} foi adicionado ao carrinho!`);
  }
}); 
<script>
let cart = [];

// Atualiza o carrinho visualmente
function updateCart() {
    const cartList = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    cartList.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = `${item.name} - R$ ${item.price.toFixed(2)}`;
        cartList.appendChild(li);
        total += item.price;
    });

    cartTotal.textContent = total.toFixed(2);
}

// Quando clicar no botão “Adicionar ao Carrinho”
document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", function () {
        const name = this.getAttribute("data-name");
        const price = parseFloat(this.getAttribute("data-price"));

        // adicionar ao array do carrinho
        cart.push({ name, price });

        // atualizar visualmente
        updateCart();
    });
});
</script>

