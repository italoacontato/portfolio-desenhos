
// =====================================
// CIRCO - GALERIA
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const listaCirco = [
        {
            nome: "MAGGIE, A PALHAÇA",
            ano: "2020",
            src: "img/circo/1-MAGGIE.webp",
            alt: "MAGGIE, A PALHAÇA"
        },
        {
            nome: "SR. SORRISO, O PALHAÇO",
            ano: "2020",
            src: "img/circo/2-SMILLE.webp",
            alt: "SR. SORRISO, O PALHAÇO"
        },
        {
            nome: "MOIRA, A VIDENTE",
            ano: "2020",
            src: "img/circo/3-MOIRA.webp",
            alt: "MADAME MOIRA"
        },
        {
            nome: "A TRAPACEIRA",
            ano: "2021",
            src: "img/circo/4-CHEATER.webp",
            alt: "A TRAPACEIRA"
        },
        {
            nome: "A MÁGICA",
            ano: "2021",
            src: "img/circo/5-MAGIC.webp",
            alt: "A MÁGICA"
        },
        {
            nome: "MOLLY E DOTTY",
            ano: "2021",
            src: "img/circo/6-MOLLY.webp",
            alt: "MOLLY E DOTTY"
        },
        {
            nome: "A MULHER BARBUDA",
            ano: "2021",
            src: "img/circo/7-BEAR.webp",
            alt: "A MULHER BARBUDA"
        },
        {
            nome: "O MALABARISTA",
            ano: "2022",
            src: "img/circo/8-JUGGLER.webp",
            alt: "O MALABARISTA"
        },
        {
            nome: "A MÃE DE LEITE",
            ano: "2022",
            src: "img/circo/9-MILKY.webp",
            alt: "A MÃE DE LEITE"
        },
        {
            nome: "A MULHER RÉPTIL",
            ano: "2023",
            src: "img/circo/10-REPTIL.webp",
            alt: "A MULHER RÉPTIL"
        },
        {
            nome: "A MULHER ELEFANTE",
            ano: "2023",
            src: "img/circo/11-ELEPHANT.webp",
            alt: "A MULHER ELEFANTE"
        },
        {
            nome: "HARLEY QUEEN",
            ano: "2025",
            src: "img/circo/12-HARLEY.webp",
            alt: "HARLEY QUEEN"
        }
    ];

    const circoGrid = document.getElementById("circo-grid");

    if (circoGrid) {

        listaCirco.forEach(personagem => {

            const item = document.createElement("div");
            item.classList.add("circo-item");

            const header = document.createElement("div");
            header.classList.add("circo-item-header");

            const titulo = document.createElement("h3");
            titulo.textContent = personagem.nome;

            const ano = document.createElement("span");
            ano.textContent = personagem.ano;

            const caixa = document.createElement("div");
            caixa.classList.add("circo-item-box");

            const imagem = document.createElement("img");
            imagem.src = personagem.src;
            imagem.alt = personagem.alt;
            imagem.loading = "lazy";

            header.appendChild(titulo);
            header.appendChild(ano);

            caixa.appendChild(imagem);

            item.appendChild(header);
            item.appendChild(caixa);

            circoGrid.appendChild(item);

        });

    }


    // =====================================
    // CIRCO - LIGHTBOX
    // =====================================

    const lightbox = document.getElementById("circo-lightbox");
    const lightboxImg = document.getElementById("circo-lightbox-img");
    const lightboxClose = document.getElementById("circo-lightbox-close");

    if (circoGrid && lightbox && lightboxImg) {

        circoGrid.addEventListener("click", event => {

            const imagem = event.target.closest(".circo-item-box img");

            if (!imagem) return;

            lightboxImg.src = imagem.src;
            lightboxImg.alt = imagem.alt;

            lightbox.classList.add("active");
            document.body.style.overflow = "hidden";

        });

    }

    function fecharLightbox() {

        if (!lightbox) return;

        lightbox.classList.remove("active");
        document.body.style.overflow = "";

    }

    if (lightboxClose) {
        lightboxClose.addEventListener("click", fecharLightbox);
    }

    if (lightbox) {

        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {
                fecharLightbox();
            }

        });

    }

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            fecharLightbox();
        }

    });


    // =====================================
    // CIRCO - LER MAIS / LER MENOS
    // =====================================

    const textoConteudo = document.getElementById("circo-texto-conteudo");
    const botaoLerMais = document.getElementById("circo-ler-mais");

    if (textoConteudo && botaoLerMais) {

        botaoLerMais.addEventListener("click", () => {

            const expandido = textoConteudo.classList.toggle("expandido");

            botaoLerMais.classList.toggle("expandido", expandido);

            botaoLerMais.setAttribute("aria-expanded", expandido);

            botaoLerMais.innerHTML = expandido
                ? 'Ler menos <i class="bi bi-chevron-down"></i>'
                : 'Ler mais <i class="bi bi-chevron-down"></i>';

        });

    }


    // =====================================
    // CIRCO - MENU MOBILE
    // =====================================

    const menuToggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("menu");
    const menuOverlay = document.getElementById("menu-overlay");
    const navLinks = document.querySelectorAll(".nav-links a");

    function fecharMenu() {

        if (!menu || !menuToggle) return;

        menu.classList.remove("menu-aberto");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");

        menuToggle.innerHTML = '<i class="bi bi-list"></i>';

    }

    if (menuToggle && menu) {

        menuToggle.addEventListener("click", () => {

            const menuAberto = menu.classList.toggle("menu-aberto");

            menuToggle.setAttribute("aria-expanded", menuAberto);

            menuToggle.setAttribute(
                "aria-label",
                menuAberto ? "Fechar menu" : "Abrir menu"
            );

            menuToggle.innerHTML = menuAberto
                ? '<i class="bi bi-x-lg"></i>'
                : '<i class="bi bi-list"></i>';

        });

    }

    if (menuOverlay) {
        menuOverlay.addEventListener("click", fecharMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            fecharMenu();
        }

    });


    // =====================================
    // CIRCO - ANO DO FOOTER
    // =====================================

    const anoAtual = document.getElementById("ano-atual");

    if (anoAtual) {
        anoAtual.textContent = new Date().getFullYear();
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
