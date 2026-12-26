(() => {
  // Menú móvil y desplegable de Servicios
  const mobileBtn = document.getElementById("mobile-menu-toggle");
  const mainNav = document.getElementById("nav-principal");
  const dropdownBtn = document.getElementById("btn-servicios-menu");
  const submenu = document.getElementById("submenu-servicios");

  function setDropdown(open) {
    if (!dropdownBtn || !submenu) return;
    dropdownBtn.setAttribute("aria-expanded", String(open));
    submenu.hidden = !open;
  }

  function setMobileMenu(open) {
    if (!mobileBtn || !mainNav) return;
    mobileBtn.setAttribute("aria-expanded", String(open));
    mainNav.classList.toggle("is-open", open);
    mobileBtn.setAttribute("aria-label", open ? "Cerrar menú de navegación" : "Abrir menú de navegación");
  }

  if (dropdownBtn && submenu) {
    dropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dropdownBtn.getAttribute("aria-expanded") === "true";
      setDropdown(!isOpen);
    });
  }

  if (mobileBtn && mainNav) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileBtn.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });
  }

  document.addEventListener("click", (e) => {
    if (dropdownBtn && submenu && !submenu.hidden) {
      if (!submenu.contains(e.target) && !dropdownBtn.contains(e.target)) {
        setDropdown(false);
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDropdown(false);
      setMobileMenu(false);
    }
  });

  // Pestañas de Prestadores y sincronización con tarjetas y menú
  const tabBtns = Array.from(document.querySelectorAll('[role="tab"]'));
  const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
  const logoTiles = Array.from(document.querySelectorAll("[data-tab-target]"));

  function selectProviderTab(tabKey) {
    tabBtns.forEach((btn) => {
      const match = btn.getAttribute("data-tab") === tabKey;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-selected", String(match));
    });

    tabPanels.forEach((panel) => {
      const match = panel.id === `panel-${tabKey}`;
      panel.hidden = !match;
    });

    logoTiles.forEach((tile) => {
      const match = tile.getAttribute("data-tab-target") === tabKey;
      tile.classList.toggle("is-selected", match);
    });
  }

  tabBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      selectProviderTab(btn.getAttribute("data-tab"));
    });

    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        const next = tabBtns[(index + 1) % tabBtns.length];
        next.focus();
        selectProviderTab(next.getAttribute("data-tab"));
      } else if (e.key === "ArrowLeft") {
        const prev = tabBtns[(index - 1 + tabBtns.length) % tabBtns.length];
        prev.focus();
        selectProviderTab(prev.getAttribute("data-tab"));
      }
    });
  });

  logoTiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      const target = tile.getAttribute("data-tab-target");
      selectProviderTab(target);
      const tablist = document.querySelector(".provider-tabs");
      if (tablist) {
        tablist.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  document.querySelectorAll("[data-select-tab]").forEach((link) => {
    link.addEventListener("click", () => {
      const key = link.getAttribute("data-select-tab");
      selectProviderTab(key);
      setDropdown(false);
      setMobileMenu(false);
    });
  });

  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      setDropdown(false);
      setMobileMenu(false);
    });
  });

  // Formulario "Querés que te llamemos?"
  const form = document.getElementById("callback-form");
  const nombreInput = document.getElementById("cb-nombre");
  const telInput = document.getElementById("cb-telefono");
  const errNombre = document.getElementById("err-nombre");
  const errTel = document.getElementById("err-telefono");
  const formStatus = document.getElementById("form-status");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      errNombre.textContent = "";
      errTel.textContent = "";
      formStatus.hidden = true;

      const nombre = nombreInput.value.trim();
      const tel = telInput.value.trim();

      if (nombre.length < 2) {
        errNombre.textContent = "Por favor escribí tu nombre y apellido.";
        valid = false;
      }

      if (tel.replace(/\D/g, "").length < 6) {
        errTel.textContent = "Por favor escribí un teléfono válido (al menos 6 números).";
        valid = false;
      }

      if (!valid) {
        if (errNombre.textContent) nombreInput.focus();
        else telInput.focus();
        return;
      }

      const motivo = document.getElementById("cb-motivo").value;
      formStatus.textContent = `¡Listo, ${nombre}! Registramos tu pedido sobre "${motivo}" para llamarte al ${tel}. (En la versión publicada se enviará directo a recepción.)`;
      formStatus.hidden = false;
      form.reset();
    });
  }

  // Botón volver arriba
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.hidden = window.scrollY <= 500;
    }, { passive: true });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
