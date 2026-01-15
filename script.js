// Link ativo na navbar
const links = document.querySelectorAll("nav a");
const pagina = window.location.pathname.split("/").pop();

links.forEach(link => {
  if (link.getAttribute("href") === pagina) {
    link.classList.add("active");
  }
});

// Efeito de escrita da carta
const texto = `
Amor do meu coração,

Não sabia fazer uma cartinha legal,
tive que apelar pras minhas nerdisses kkkkkkkkkkk.
Tecnicamente é uma carta, né?

Queria começar dizendo o quanto você é importante pra mim
e o tamanho da minha certeza de que é você que eu quero pra minha vida.
Mas… infelizmente não posso explicar tudo isso,
até porque não dá pra representar com palavras,
e muito menos explicar o quanto eu te amo.

Desde que você chegou na minha vida,
só consigo pensar em você 24 horas por dia,
é sério kkkkkkkkkkkkkk.
Ahhhh, como eu amo esse seu sorriso…
ele é o motivo da minha alegria.

Quero que você saiba que eu jamais vou deixar de te amar,
independente do que acontecer.
Você é a minha vida e o meu motivo de continuar lutando.
Eu te amo mais que tudo.

E eu não tenho muitas certezas na minha vida,
mas a minha maior certeza
é que é com você que eu quero viver.

Esse site deu trabalho kkkkkkkkkkkkkk,
espero que tenha gostado. Sei que não é o melhor presente,
mas foi feito de coração.

Talvez uma carta você pudesse ter gostado mais,
mas minha letra é péssima, eu não desenho e sou ruim até fazendo origami
até porque meu unico talento é amar você.

Então esse foi o meu jeitinho de demonstrar meu amor por você
e tentar te dar um presente legal.

Depois eu compenso por não ter dado nada tão bom.
Perdi no Natal e agora provavelmente perdi de novo.

Seu presente foi melhor que o meu, né?
Mas não se anima muito não…
ainda tô ganhando, e pras próximas datas eu venho forte… 



Se prepare…

Eu te amo, minha pretinha. 🖤

                                                               De: Jonas
`;

const el = document.getElementById("textoCarta");
let i = 0;

function escrever() {
  if (el && i < texto.length) {
    el.innerHTML += texto.charAt(i);
    i++;
    setTimeout(escrever, 45);
  }
}

if (el) escrever();
// CONTADOR DE DIAS JUNTOS
const inicio = new Date("2025-16-01"); // <-- MUDA PRA DATA REAL
const hoje = new Date();
const diff = hoje - inicio;
const dias = Math.floor(diff / (1000 * 60 * 60 * 24));

const contador = document.getElementById("contador");
if (contador) {
  contador.innerText = `Já são ${dias} dias ao seu lado ❤️`;
}

function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}

const elementos = document.querySelectorAll(".animar");

window.addEventListener("scroll", () => {
  elementos.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});

// MODAL DE FOTOS
function abrirModal(src) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modalImg");

  modal.style.display = "flex";
  modalImg.src = src;
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";
}

document.addEventListener("DOMContentLoaded", () => {

  const contador = document.getElementById("contador");
  if (!contador) return;

  // MUDA PRA DATA REAL
  const inicio = new Date(2025, 16, 1); 
  // ano, mês (0 = janeiro), dia

  const hoje = new Date();

  const diff = hoje.getTime() - inicio.getTime();
  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));

  contador.textContent = `Já são ${dias} dias ao seu lado ❤️`;
});
