// EFEITO DA FOTO NA HERO AO PASSAR O MOUSE

const hero = document.getElementById('hero');

window.addEventListener('mousemove', (e) => {
  const width = window.innerWidth;
  const height = window.innerHeight;

  // Calcula a posição do mouse relativa ao centro da tela (-0.5 a 0.5)
  const mouseX = (e.clientX / width) - 0.5;
  const mouseY = (e.clientY / height) - 0.5;

  // Intensidade do deslocamento (ajuste para mover mais ou menos)
  const intensidadeX = 2;
  const intensidadeY = 2;

  // Mão dupla: mantém o centro X em 50% e o topo Y em 20%
  const moveX = 50 + (mouseX * intensidadeX);
  const moveY = 20 + (mouseY * intensidadeY);

  hero.style.backgroundPosition = `${moveX}% ${moveY}%`;
});


// MENU MOBILE

const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');
const menuOverlay = document.getElementById('menu-overlay');
const navLinks = document.querySelectorAll('.nav-links a');

// Abrir e fechar o menu
menuToggle.addEventListener('click', () => {
  const menuAberto = menu.classList.toggle('menu-aberto');

  menuToggle.setAttribute('aria-expanded', menuAberto);
  menuToggle.setAttribute(
    'aria-label',
    menuAberto ? 'Fechar menu' : 'Abrir menu'
  );

  // Alterar o ícone
  menuToggle.innerHTML = menuAberto
    ? '<i class="bi bi-x-lg"></i>'
    : '<i class="bi bi-list"></i>';
});

// Fechar ao clicar no fundo escuro
menuOverlay.addEventListener('click', fecharMenu);

// Fechar ao selecionar uma opção
navLinks.forEach(link => {
  link.addEventListener('click', fecharMenu);
});

// Função para fechar o menu
function fecharMenu() {
  menu.classList.remove('menu-aberto');

  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menu');
  menuToggle.innerHTML = '<i class="bi bi-list"></i>';
}

// Fechar menu ao pressionar ESC
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    fecharMenu();
  }
});



// SOBRE MIM - EXPANDIR TEXTO
// =====================================

const sobreConteudo = document.getElementById('sobre-conteudo');
const sobreToggle = document.getElementById('sobre-toggle');

sobreToggle.addEventListener('click', () => {

  const expandido = sobreConteudo.classList.toggle('expandido');

  sobreToggle.classList.toggle('expandido', expandido);

  sobreToggle.setAttribute('aria-expanded', expandido);

  sobreToggle.innerHTML = expandido
    ? 'LER MENOS <i class="bi bi-chevron-up"></i>'
    : 'LER MAIS <i class="bi bi-chevron-down"></i>';

});


// SEÇÃO DESENHOS

document.addEventListener("DOMContentLoaded", () => {

  const listaDesenhos = [
    { src: "img/desenhos/1-1.webp", alt: "Desenho 1" },
    { src: "img/desenhos/1-2.webp", alt: "Desenho 2" },
    { src: "img/desenhos/1-3.webp", alt: "Desenho 3" },
    { src: "img/desenhos/2-1.webp", alt: "Desenho 4" },
    { src: "img/desenhos/2-2.webp", alt: "Desenho 5" },
    { src: "img/desenhos/2-3.webp", alt: "Desenho 6" },
    { src: "img/desenhos/3-1.webp", alt: "Desenho 7" },
    { src: "img/desenhos/3-2.webp", alt: "Desenho 8" },
    { src: "img/desenhos/3-3.webp", alt: "Desenho 9" },
    { src: "img/desenhos/4-1.webp", alt: "Desenho 10" },
    { src: "img/desenhos/4-2.webp", alt: "Desenho 11" },
    { src: "img/desenhos/4-3.webp", alt: "Desenho 12" },
    { src: "img/desenhos/5-1.webp", alt: "Desenho 13" },
    { src: "img/desenhos/5-2.webp", alt: "Desenho 14" },
    { src: "img/desenhos/5-3.webp", alt: "Desenho 15" },
    { src: "img/desenhos/6-1.webp", alt: "Desenho 16" },
    { src: "img/desenhos/6-2.webp", alt: "Desenho 17" },
    { src: "img/desenhos/6-3.webp", alt: "Desenho 18" },
    { src: "img/desenhos/7-1.webp", alt: "Desenho 19" },
    { src: "img/desenhos/7-2.webp", alt: "Desenho 20" },
    { src: "img/desenhos/7-3.webp", alt: "Desenho 21" },
    { src: "img/desenhos/8-1.webp", alt: "Desenho 22" },
    { src: "img/desenhos/8-2.webp", alt: "Desenho 23" },
    { src: "img/desenhos/8-3.webp", alt: "Desenho 24" }
  ];

  const gridContainer = document.getElementById("desenhos-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.querySelector(".lightbox-close");

  listaDesenhos.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("desenho-card");

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt;

    card.appendChild(img);
    gridContainer.appendChild(card);

    card.addEventListener("click", () => {
      lightboxImg.src = item.src;
      lightbox.classList.add("active");
    });
  });

  lightboxClose.addEventListener("click", () => {
    lightbox.classList.remove("active");
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("active");
    }
  });
});

// AVATAR

// Configuração das categorias e ordem de sobreposição (z-index)
const avatarData = {
  corpo: {
    label: "Corpo",
    zIndex: 1,
    items: [
      { id: "corpo_1", path: "img/assets/corpo/BUSTO.webp", thumb: "img/assets/corpo/BUSTO.webp" }
    ]
  },
  boca: {
    label: "Boca",
    zIndex: 2,
    items: [
      { id: "boca_1", path: "img/assets/boca/BOCA 1.webp", thumb: "img/assets/boca/BOCA 1.webp" },
      { id: "boca_2", path: "img/assets/boca/BOCA 2.webp", thumb: "img/assets/boca/BOCA 2.webp" },
      { id: "boca_3", path: "img/assets/boca/BOCA 3.webp", thumb: "img/assets/boca/BOCA 3.webp" },
      { id: "boca_4", path: "img/assets/boca/BOCA 4.webp", thumb: "img/assets/boca/BOCA 4.webp" },
      { id: "boca_5", path: "img/assets/boca/BOCA 5.webp", thumb: "img/assets/boca/BOCA 5.webp" },
      { id: "boca_6", path: "img/assets/boca/BOCA 6.webp", thumb: "img/assets/boca/BOCA 6.webp" },
      { id: "boca_7", path: "img/assets/boca/BOCA 7.webp", thumb: "img/assets/boca/BOCA 7.webp" },
      { id: "boca_8", path: "img/assets/boca/BOCA 8.webp", thumb: "img/assets/boca/BOCA 8.webp" },
      { id: "boca_8", path: "img/assets/boca/BOCA 9.webp", thumb: "img/assets/boca/BOCA 9.webp" },
      { id: "boca_8", path: "img/assets/boca/BOCA 10.webp", thumb: "img/assets/boca/BOCA 10.webp" }
    ]
  },
  olhos: {
    label: "Olho",
    zIndex: 3,
    items: [
      { id: "olho_1", path: "img/assets/olho/OLHO 1.webp", thumb: "img/assets/olho/OLHO 1.webp" },
      { id: "olho_2", path: "img/assets/olho/OLHO 2.webp", thumb: "img/assets/olho/OLHO 2.webp" },
      { id: "olho_3", path: "img/assets/olho/OLHO 3.webp", thumb: "img/assets/olho/OLHO 3.webp" },
      { id: "olho_4", path: "img/assets/olho/OLHO 4.webp", thumb: "img/assets/olho/OLHO 4.webp" },
      { id: "olho_5", path: "img/assets/olho/OLHO 5.webp", thumb: "img/assets/olho/OLHO 5.webp" },
      { id: "olho_6", path: "img/assets/olho/OLHO 6.webp", thumb: "img/assets/olho/OLHO 6.webp" },
      { id: "olho_7", path: "img/assets/olho/OLHO 7.webp", thumb: "img/assets/olho/OLHO 7.webp" },
      { id: "olho_8", path: "img/assets/olho/OLHO 8.webp", thumb: "img/assets/olho/OLHO 8.webp" },
      { id: "olho_8", path: "img/assets/olho/OLHO 9.webp", thumb: "img/assets/olho/OLHO 9.webp" },
      { id: "olho_8", path: "img/assets/olho/OLHO 10.webp", thumb: "img/assets/olho/OLHO 10.webp" }
      
    ]
  },
  nariz: {
    label: "Nariz",
    zIndex: 4,
    items: [
      { id: "nariz_1", path: "img/assets/nariz/NARIZ-1.webp", thumb: "img/assets/nariz/NARIZ-1.webp" },
      { id: "nariz_2", path: "img/assets/nariz/NARIZ-2.webp", thumb: "img/assets/nariz/NARIZ-2.webp" },
      { id: "nariz_3", path: "img/assets/nariz/NARIZ-3.webp", thumb: "img/assets/nariz/NARIZ-3.webp" },
      { id: "nariz_4", path: "img/assets/nariz/NARIZ-4.webp", thumb: "img/assets/nariz/NARIZ-4.webp" },
      { id: "nariz_5", path: "img/assets/nariz/NARIZ-5.webp", thumb: "img/assets/nariz/NARIZ-5.webp" },
      { id: "nariz_6", path: "img/assets/nariz/NARIZ-7.webp", thumb: "img/assets/nariz/NARIZ-7.webp" },
      { id: "nariz_8", path: "img/assets/nariz/NARIZ-8.webp", thumb: "img/assets/nariz/NARIZ-8.webp" },
      { id: "nariz_8", path: "img/assets/nariz/NARIZ-9.webp", thumb: "img/assets/nariz/NARIZ-9.webp" },
      { id: "nariz_8", path: "img/assets/nariz/NARIZ-10.webp", thumb: "img/assets/nariz/NARIZ-10.webp" }
    ]
  },
  cabelo: {
    label: "Cabelo",
    zIndex: 5,
    items: [
      { id: "cabelo_1", path: "img/assets/cabelo/CABELO 1.webp", thumb: "img/assets/cabelo/CABELO 1.webp" },
      { id: "cabelo_2", path: "img/assets/cabelo/CABELO 2.webp", thumb: "img/assets/cabelo/CABELO 2.webp" },
      { id: "cabelo_3", path: "img/assets/cabelo/CABELO 3.webp", thumb: "img/assets/cabelo/CABELO 3.webp" },
      { id: "cabelo_4", path: "img/assets/cabelo/CABELO 4.webp", thumb: "img/assets/cabelo/CABELO 4.webp" },
      { id: "cabelo_5", path: "img/assets/cabelo/CABELO 5.webp", thumb: "img/assets/cabelo/CABELO 5.webp" },
      { id: "cabelo_6", path: "img/assets/cabelo/CABELO 6.webp", thumb: "img/assets/cabelo/CABELO 6.webp" },
      { id: "cabelo_7", path: "img/assets/cabelo/CABELO 7.webp", thumb: "img/assets/cabelo/CABELO 7.webp" },
      { id: "cabelo_8", path: "img/assets/cabelo/CABELO 8.webp", thumb: "img/assets/cabelo/CABELO 8.webp" },
      { id: "cabelo_8", path: "img/assets/cabelo/CABELO 9.webp", thumb: "img/assets/cabelo/CABELO 9.webp" },
      { id: "cabelo_8", path: "img/assets/cabelo/CABELO 10.webp", thumb: "img/assets/cabelo/CABELO 10.webp" },
      { id: "cabelo_8", path: "img/assets/cabelo/CABELO 11.webp", thumb: "img/assets/cabelo/CABELO 11.webp" }
    ]
  },
  roupa: {
    label: "Roupa",
    zIndex: 6,
    items: [
      { id: "roupa_1", path: "img/assets/roupa/ROUPA 1.webp", thumb: "img/assets/roupa/ROUPA 1.webp" },
      { id: "roupa_2", path: "img/assets/roupa/ROUPA 2.webp", thumb: "img/assets/roupa/ROUPA 2.webp" },
      { id: "roupa_3", path: "img/assets/roupa/ROUPA 3.webp", thumb: "img/assets/roupa/ROUPA 3.webp" },
      { id: "roupa_4", path: "img/assets/roupa/ROUPA 4.webp", thumb: "img/assets/roupa/ROUPA 4.webp" },
      { id: "roupa_5", path: "img/assets/roupa/ROUPA 5.webp", thumb: "img/assets/roupa/ROUPA 5.webp" },
      { id: "roupa_6", path: "img/assets/roupa/ROUPA 6.webp", thumb: "img/assets/roupa/ROUPA 6.webp" },
      { id: "roupa_7", path: "img/assets/roupa/ROUPA 7.webp", thumb: "img/assets/roupa/ROUPA 7.webp" },
      { id: "roupa_8", path: "img/assets/roupa/ROUPA 8.webp", thumb: "img/assets/roupa/ROUPA 8.webp" },
      { id: "roupa_8", path: "img/assets/roupa/ROUPA 9.webp", thumb: "img/assets/roupa/ROUPA 9.webp" },
      { id: "roupa_8", path: "img/assets/roupa/ROUPA 10.webp", thumb: "img/assets/roupa/ROUPA 10.webp" },
      { id: "roupa_8", path: "img/assets/roupa/ROUPA 11.webp", thumb: "img/assets/roupa/ROUPA 11.webp" }
    ]
  },
  fundo: {
    label: "Fundo",
    zIndex: 0,
    items: [
      { id: "fundo_1", path: "img/assets/fundo/FUNDO 1.webp", thumb: "img/assets/fundo/FUNDO 1.webp" },
      { id: "fundo_2", path: "img/assets/fundo/FUNDO 2.webp", thumb: "img/assets/fundo/FUNDO 2.webp" },
      { id: "fundo_3", path: "img/assets/fundo/FUNDO 3.webp", thumb: "img/assets/fundo/FUNDO 3.webp" },
      { id: "fundo_4", path: "img/assets/fundo/FUNDO 4.webp", thumb: "img/assets/fundo/FUNDO 4.webp" },
      { id: "fundo_5", path: "img/assets/fundo/FUNDO 5.webp", thumb: "img/assets/fundo/FUNDO 5.webp" },
      { id: "fundo_6", path: "img/assets/fundo/FUNDO 6.webp", thumb: "img/assets/fundo/FUNDO 6.webp" },
      { id: "fundo_7", path: "img/assets/fundo/FUNDO 7.webp", thumb: "img/assets/fundo/FUNDO 7.webp" },
      { id: "fundo_8", path: "img/assets/fundo/FUNDO 8.webp", thumb: "img/assets/fundo/FUNDO 8.webp" },
      { id: "fundo_8", path: "img/assets/fundo/FUNDO 9.webp", thumb: "img/assets/fundo/FUNDO 9.webp" },
      { id: "fundo_8", path: "img/assets/fundo/FUNDO 10.webp", thumb: "img/assets/fundo/FUNDO 10.webp" }
    ]
  }
};

// Peça de corpo padrão fixa
const defaultBody = avatarData.corpo.items[0];

// Inicia com o corpo já fixo selecionado
let currentAvatar = {
  corpo: defaultBody
};

let currentCategory = "boca"; // Já abre direto na Boca (ou na categoria que preferir)

// Histórico para Desfazer e Refazer
let historyStack = [];
let redoStack = [];

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  renderCategoryTabs();
  selectCategory(currentCategory);
  updateAvatarDisplay(); // Já renderiza o corpo na tela ao carregar a página
});

// Renderiza as abas de categorias (Esconde a aba "Corpo" se quiser que fique 100% automático)
function renderCategoryTabs() {
  const tabsContainer = document.getElementById("category-tabs");
  tabsContainer.innerHTML = "";

  Object.keys(avatarData).forEach((catKey) => {
    // Se não quiser mostrar a aba do corpo já que ele é fixo, descomente a linha abaixo:
    // if (catKey === "corpo") return;

    const btn = document.createElement("button");
    btn.classList.add("tab-btn");
    if (catKey === currentCategory) btn.classList.add("active");
    btn.textContent = avatarData[catKey].label;
    btn.onclick = () => selectCategory(catKey);
    tabsContainer.appendChild(btn);
  });
}

// Troca de categoria ativa
function selectCategory(catKey) {
  currentCategory = catKey;

  const availableCategories = Object.keys(avatarData);
  document.querySelectorAll(".tab-btn").forEach((btn, idx) => {
    const key = availableCategories[idx];
    btn.classList.toggle("active", key === catKey);
  });

  renderOptions(catKey);
}

// Renderiza as opções de itens
function renderOptions(catKey) {
  const grid = document.getElementById("options-grid");
  grid.innerHTML = "";

  const category = avatarData[catKey];

  category.items.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("option-card");

    if (currentAvatar[catKey] && currentAvatar[catKey].id === item.id) {
      card.classList.add("selected");
    }

    const img = document.createElement("img");
    img.src = item.thumb;
    img.alt = item.id;

    card.appendChild(img);

    // Se for a categoria corpo, podemos desativar o clique para não desmarcar
    if (catKey !== "corpo") {
      card.onclick = () => selectPiece(catKey, item);
    }

    grid.appendChild(card);
  });
}

// Seleciona uma peça e guarda no histórico
function selectPiece(categoryKey, item) {
  historyStack.push(JSON.parse(JSON.stringify(currentAvatar)));
  redoStack = [];

  currentAvatar[categoryKey] = item;

  updateAvatarDisplay();
  renderOptions(categoryKey);
}

// Desenha as camadas no elemento visual do avatar
function updateAvatarDisplay() {
  const display = document.getElementById("avatar-display");
  display.innerHTML = "";

  const sortedCategories = Object.keys(avatarData).sort(
    (a, b) => avatarData[a].zIndex - avatarData[b].zIndex
  );

  sortedCategories.forEach((catKey) => {
    const item = currentAvatar[catKey];
    if (item) {
      const img = document.createElement("img");
      img.src = item.path;
      img.classList.add("avatar-layer");
      img.style.zIndex = avatarData[catKey].zIndex;
      display.appendChild(img);
    }
  });
}

// ==========================================
// BOTÕES: LIMPAR, VOLTAR E AVANÇAR
// ==========================================

// Botão Limpar mantém sempre o corpo
document.getElementById("btn-clear").addEventListener("click", () => {
  historyStack.push(JSON.parse(JSON.stringify(currentAvatar)));
  redoStack = [];

  // Mantém somente o corpo ao limpar tudo
  currentAvatar = {
    corpo: defaultBody
  };

  updateAvatarDisplay();
  renderOptions(currentCategory);
});

document.getElementById("btn-prev").addEventListener("click", () => {
  if (historyStack.length === 0) return;

  redoStack.push(JSON.parse(JSON.stringify(currentAvatar)));
  currentAvatar = historyStack.pop();

  // Garante que o corpo continue lá mesmo ao desfazer
  if (!currentAvatar.corpo) {
    currentAvatar.corpo = defaultBody;
  }

  updateAvatarDisplay();
  renderOptions(currentCategory);
});

document.getElementById("btn-next").addEventListener("click", () => {
  if (redoStack.length === 0) return;

  historyStack.push(JSON.parse(JSON.stringify(currentAvatar)));
  currentAvatar = redoStack.pop();

  if (!currentAvatar.corpo) {
    currentAvatar.corpo = defaultBody;
  }

  updateAvatarDisplay();
  renderOptions(currentCategory);
});

// ==========================================
// FUNÇÃO DE DOWNLOAD HD COM LOGO FIXA
// ==========================================
document.getElementById("btn-download").addEventListener("click", downloadAvatar);

function downloadAvatar() {
  const exportSize = 2000;
  const canvas = document.createElement("canvas");
  canvas.width = exportSize;
  canvas.height = exportSize;
  const ctx = canvas.getContext("2d");

  ctx.imageSmoothingEnabled = false;

  const layers = Array.from(document.querySelectorAll(".avatar-layer"));

  if (layers.length === 0) {
    alert("Selecione pelo menos uma peça para o avatar antes de baixar!");
    return;
  }

  const loadImages = layers.map((img) => {
    return new Promise((resolve, reject) => {
      const newImg = new Image();
      newImg.crossOrigin = "anonymous";
      newImg.onload = () => resolve({ img: newImg, zIndex: parseInt(img.style.zIndex) || 0 });
      newImg.onerror = reject;
      newImg.src = img.src;
    });
  });

  const loadLogo = new Promise((resolve) => {
    const logoImg = new Image();
    logoImg.crossOrigin = "anonymous";
    logoImg.onload = () => resolve(logoImg);
    logoImg.onerror = () => {
      console.warn("Logo não encontrada na pasta assets. O avatar será baixado sem logo.");
      resolve(null);
    };
    logoImg.src = "img/assets/logo.png";
  });

  Promise.all([...loadImages, loadLogo])
    .then((results) => {
      const logoImg = results.pop();
      const avatarImages = results;

      avatarImages.sort((a, b) => a.zIndex - b.zIndex);

      avatarImages.forEach((item) => {
        ctx.drawImage(item.img, 0, 0, canvas.width, canvas.height);
      });

      if (logoImg) {
        const logoWidth = 1000;
        const logoHeight = 1000;
        const padding = 10;

        const logoX = canvas.width - logoWidth - padding;
        const logoY = canvas.height - logoHeight - padding;

        ctx.drawImage(logoImg, logoX, logoY, logoWidth, logoHeight);
      }

      const link = document.createElement("a");
      link.download = "meu-avatar.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    })
    .catch((err) => {
      console.error("Erro ao gerar o download:", err);
      alert("Houve um problema ao carregar as imagens para o download. Lembre-se de usar um servidor local (como o Live Server).");
    });
}

// DATA DO FOOTER

document.addEventListener("DOMContentLoaded", () => {
  const spanAno = document.getElementById("ano-atual");
  if (spanAno) {
    spanAno.textContent = new Date().getFullYear();
  }
});

// ========================================
// BOTÃO VOLTAR AO TOPO
// ========================================

const btnTopo = document.getElementById("btn-topo");

// Mostrar ou esconder o botão ao rolar a página

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        btnTopo.classList.add("visivel");
    } else {
        btnTopo.classList.remove("visivel");
    }

});

// Voltar ao topo suavemente

btnTopo.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});