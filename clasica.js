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

  // Formulario "Querés que te llamemos?" con regulación estricta y anti-spam local
  const form = document.getElementById("callback-form");
  const nombreInput = document.getElementById("cb-nombre");
  const telInput = document.getElementById("cb-telefono");
  const motivoSelect = document.getElementById("cb-motivo");
  const emailInput = document.getElementById("cb-email");
  const mensajeInput = document.getElementById("cb-mensaje");
  const hpInput = document.getElementById("cb-website");
  const errNombre = document.getElementById("err-nombre");
  const errTel = document.getElementById("err-telefono");
  const formStatus = document.getElementById("form-status");

  const NAME_ALLOWED_RE = /^[A-Za-zÀ-ÖØ-öø-ÿ' .-]{2,80}$/;
  const HAS_TWO_LETTERS_RE = /[A-Za-zÀ-ÖØ-öø-ÿ].*[A-Za-zÀ-ÖØ-öø-ÿ]/;
  const PHONE_ALLOWED_RE = /^[0-9+\-()\s]{6,22}$/;
  const EMAIL_SIMPLE_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const CTRL_CHARS_RE = /[\u0000-\u001F\u007F]/g;
  const RL_KEY = "solar_clasica_rl_v1";
  const RL_WINDOW_MS = 10 * 60 * 1000;
  const RL_MAX_SUBMITS = 3;
  const RL_COOLDOWNS_MS = [30 * 1000, 120 * 1000, 600 * 1000];
  const MIN_FILL_MS = 2500;
  let memoryRl = { submits: [], violations: 0, blockedUntil: 0 };

  function cleanText(raw) {
    return String(raw || "")
      .replace(CTRL_CHARS_RE, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function readRl() {
    try {
      const raw = window.localStorage.getItem(RL_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (
          parsed &&
          Array.isArray(parsed.submits) &&
          Number.isFinite(parsed.violations) &&
          Number.isFinite(parsed.blockedUntil)
        ) {
          return parsed;
        }
      }
    } catch {
      // Fallback a memoria
    }
    return memoryRl;
  }

  function writeRl(state) {
    memoryRl = state;
    try {
      window.localStorage.setItem(RL_KEY, JSON.stringify(state));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  if (form) {
    form.dataset.loadedAt = String(Date.now());

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      errNombre.textContent = "";
      errTel.textContent = "";
      formStatus.hidden = true;

      if (hpInput && hpInput.value.trim().length > 0) {
        form.reset();
        form.dataset.loadedAt = String(Date.now());
        return;
      }

      const now = Date.now();
      const rl = readRl();
      rl.submits = rl.submits.filter(
        (ts) => Number.isFinite(ts) && now - ts < RL_WINDOW_MS
      );

      if (now < rl.blockedUntil) {
        const waitSecs = Math.max(1, Math.ceil((rl.blockedUntil - now) / 1000));
        formStatus.textContent = `Demasiados intentos recientes. Por favor esperá ${waitSecs} segundos antes de volver a enviar.`;
        formStatus.hidden = false;
        return;
      }

      const loadedAt = Number(form.dataset.loadedAt || 0);
      if (loadedAt > 0 && now - loadedAt < MIN_FILL_MS) {
        formStatus.textContent =
          "Por favor tomate un instante antes de enviar tu solicitud.";
        formStatus.hidden = false;
        return;
      }

      let valid = true;
      const nombre = cleanText(nombreInput.value);
      const tel = cleanText(telInput.value);
      const telDigits = tel.replace(/\D/g, "");
      const email = emailInput ? cleanText(emailInput.value) : "";
      const mensaje = mensajeInput ? cleanText(mensajeInput.value) : "";

      if (
        nombre.length < 2 ||
        nombre.length > 80 ||
        !NAME_ALLOWED_RE.test(nombre) ||
        !HAS_TWO_LETTERS_RE.test(nombre)
      ) {
        errNombre.textContent =
          "Por favor escribí tu nombre y apellido (solo letras, entre 2 y 80 caracteres).";
        valid = false;
      }

      if (
        tel.length > 22 ||
        !PHONE_ALLOWED_RE.test(tel) ||
        telDigits.length < 6 ||
        telDigits.length > 15
      ) {
        errTel.textContent =
          "Por favor escribí un teléfono válido (entre 6 y 15 dígitos).";
        valid = false;
      }

      if (email && (email.length > 120 || !EMAIL_SIMPLE_RE.test(email))) {
        formStatus.textContent = "Por favor ingresá un correo electrónico válido.";
        formStatus.hidden = false;
        valid = false;
      }

      if (mensaje.length > 500) {
        formStatus.textContent = "El mensaje no puede superar los 500 caracteres.";
        formStatus.hidden = false;
        valid = false;
      }

      let motivo = "Consulta";
      if (motivoSelect) {
        const allowed = Array.from(motivoSelect.options).map((o) => o.value);
        const picked = cleanText(motivoSelect.value);
        if (allowed.includes(picked)) {
          motivo = picked;
        } else {
          formStatus.textContent = "Por favor elegí un motivo válido de la lista.";
          formStatus.hidden = false;
          valid = false;
        }
      }

      if (!valid) {
        if (errNombre.textContent) nombreInput.focus();
        else if (errTel.textContent) telInput.focus();
        return;
      }

      rl.submits.push(now);
      if (rl.submits.length > RL_MAX_SUBMITS) {
        const idx = Math.min(rl.violations, RL_COOLDOWNS_MS.length - 1);
        rl.blockedUntil = now + RL_COOLDOWNS_MS[idx];
        rl.violations += 1;
        writeRl(rl);
        const waitSecs = Math.ceil(RL_COOLDOWNS_MS[idx] / 1000);
        formStatus.textContent = `Demasiados intentos recientes. Por favor esperá ${waitSecs} segundos antes de volver a enviar.`;
        formStatus.hidden = false;
        return;
      }
      writeRl(rl);

      formStatus.textContent = `¡Listo, ${nombre}! Registramos tu pedido sobre "${motivo}" para llamarte al ${tel}. (En la versión publicada se enviará directo a recepción.)`;
      formStatus.hidden = false;
      form.reset();
      form.dataset.loadedAt = String(Date.now());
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
