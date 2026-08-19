/* ================================================================
   ELLEN CRISTINA — MM NEGÓCIOS VEÍCULOS
   ================================================================
   IMPORTANTE: edite apenas o WHATSAPP_NUMBER abaixo para configurar
   o número de contato em todo o site de uma única vez.
   Formato: apenas números, com DDI + DDD. Ex.: 5591987654321
   ================================================================ */

const WHATSAPP_NUMBER = "SEU_NUMERO_AQUI";

const DEFAULT_MESSAGE = "Olá, Ellen! Vim pelo seu site e quero saber mais sobre as motos.";

function buildWhatsAppLink(message) {
  const text = encodeURIComponent(message || DEFAULT_MESSAGE);
  return "https://wa.me/" + 5591991314430 + "?text=" + text;
}

(function () {
  "use strict";

  const header = document.getElementById("header");
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");

  /* ---------- Links de WhatsApp ---------- */
  document.querySelectorAll(".js-whatsapp").forEach(function (link) {
    link.href = buildWhatsAppLink(link.dataset.whatsapp);
  });

  /* ---------- Header ao rolar ---------- */
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 24);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  function setMenu(open) {
    hamburger.classList.toggle("active", open);
    mobileMenu.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("no-scroll", open);
  }

  hamburger.addEventListener("click", function () {
    setMenu(!mobileMenu.classList.contains("open"));
  });

  mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
      setMenu(false);
    }
  });

  /* ---------- Destaque do link ativo ---------- */
  const navLinks = document.querySelectorAll(".nav__link");

  const sections = Array.from(navLinks)
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  /* ---------- Animações de entrada ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  revealEls.forEach(function (el, index) {
    el.style.setProperty("--reveal-delay", (index % 4) * 90 + "ms");
    revealObserver.observe(el);
  });

  /* ---------- Stagger dos cards/etapas ---------- */
  [".cards", ".steps", ".gallery"].forEach(function (selector) {
    document.querySelectorAll(selector + " .reveal").forEach(function (el, index) {
      el.style.setProperty("--reveal-delay", index * 110 + "ms");
    });
  });
})();
