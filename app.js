(() => {
  const WA_BASE = "https://wa.me/543516798911?text=";

  const topbar = document.getElementById("app-topbar");
  const btnBack = document.getElementById("btn-back");
  const btnBrandCenter = document.getElementById("btn-brand-center");
  const stage = document.getElementById("app-stage");
  const dockWa = document.getElementById("dock-whatsapp");
  const welcomeLogo = document.querySelector(".welcome-logo");
  const welcomeSentinel = welcomeLogo || document.getElementById("welcome-brand-sentinel");

  const viewSections = Array.from(document.querySelectorAll("[data-view]"));
  const views = new Map();
  viewSections.forEach((section) => {
    views.set(section.dataset.view, section);
  });

  let currentViewId = "inicio";
  let isDesktopFrame = window.matchMedia("(min-width: 680px)").matches;
  const desktopQuery = window.matchMedia("(min-width: 680px)");

  function updateHeaderVisibility() {
    if (!topbar) return;
    if (currentViewId !== "inicio") {
      topbar.dataset.mode = "subview";
      topbar.dataset.visible = "true";
      return;
    }

    topbar.dataset.mode = "home-scrolled";
    if (!welcomeSentinel) {
      topbar.dataset.visible = "false";
      return;
    }

    const sentinelRect = welcomeSentinel.getBoundingClientRect();
    let threshold = 8;
    if (isDesktopFrame && stage) {
      threshold = stage.getBoundingClientRect().top + 8;
    }

    const brandScrolledPast = sentinelRect.bottom <= threshold;
    topbar.dataset.visible = String(brandScrolledPast);
  }

  function updateDockWhatsApp(viewEl) {
    if (!dockWa || !viewEl) return;
    const msg =
      viewEl.dataset.waText ||
      "Hola, quisiera consultar por los servicios de Solar Servicios Sociales.";
    dockWa.href = `${WA_BASE}${encodeURIComponent(msg)}`;
  }

  function resetScrollTop() {
    if (stage) stage.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function navigateTo(targetId, { pushHash = true, direction = "forward", moveFocus = true } = {}) {
    const safeId = views.has(targetId) ? targetId : "inicio";
    const nextView = views.get(safeId);
    if (!nextView) return;

    const isSame = safeId === currentViewId && !nextView.hidden;

    views.forEach((section, id) => {
      const active = id === safeId;
      section.hidden = !active;
      section.classList.remove("is-entering-forward", "is-entering-back");
    });

    if (!isSame) {
      void nextView.offsetWidth;
      nextView.classList.add(
        direction === "back" ? "is-entering-back" : "is-entering-forward"
      );
    }

    currentViewId = safeId;
    updateDockWhatsApp(nextView);
    resetScrollTop();
    updateHeaderVisibility();

    if (pushHash) {
      const desiredHash = `#${safeId}`;
      if (window.location.hash !== desiredHash) {
        window.location.hash = desiredHash;
      }
    }

    if (moveFocus) {
      const heading = nextView.querySelector(".welcome-title, .view-title");
      if (heading) {
        heading.focus({ preventScroll: true });
      }
    }
  }

  // Botones burbuja con data-goto
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-goto]");
    if (!trigger) return;
    const target = trigger.getAttribute("data-goto");
    if (target) {
      navigateTo(target, { pushHash: true, direction: "forward" });
    }
  });

  // Botón circular ← Volver
  if (btnBack) {
    btnBack.addEventListener("click", () => {
      const current = views.get(currentViewId);
      const parentId = current?.dataset.parent || "inicio";
      navigateTo(parentId, { pushHash: true, direction: "back" });
    });
  }

  // Logo centrado del encabezado: en inicio vuelve arriba; en subvista vuelve al inicio
  if (btnBrandCenter) {
    btnBrandCenter.addEventListener("click", () => {
      if (currentViewId === "inicio") {
        if (isDesktopFrame && stage) {
          stage.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } else {
        navigateTo("inicio", { pushHash: true, direction: "back" });
      }
    });
  }

  // Scroll listeners (móvil usa window, escritorio usa .app-stage)
  window.addEventListener("scroll", updateHeaderVisibility, { passive: true });
  if (stage) {
    stage.addEventListener("scroll", updateHeaderVisibility, { passive: true });
  }
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener("change", (e) => {
      isDesktopFrame = e.matches;
      updateHeaderVisibility();
    });
  }

  // IntersectionObserver como respaldo reactivo al cruzar la marca
  if ("IntersectionObserver" in window && welcomeSentinel) {
    const observer = new IntersectionObserver(updateHeaderVisibility, {
      threshold: [0, 0.1, 1],
    });
    observer.observe(welcomeSentinel);
  }

  // Botón físico Atrás del teléfono / historial del navegador
  window.addEventListener("hashchange", () => {
    const hashId = window.location.hash.replace(/^#/, "") || "inicio";
    if (hashId !== currentViewId) {
      const current = views.get(currentViewId);
      const isParent = current?.dataset.parent === hashId || hashId === "inicio";
      navigateTo(hashId, {
        pushHash: false,
        direction: isParent ? "back" : "forward",
      });
    }
  });

  // Inicializar según hash actual
  const initialHash = window.location.hash.replace(/^#/, "");
  const initialView = views.has(initialHash) ? initialHash : "inicio";
  navigateTo(initialView, {
    pushHash: false,
    direction: "forward",
    moveFocus: false,
  });

  // Formulario simple "Pedir que me llamen"
  const form = document.getElementById("callback-form");
  const nombreInput = document.getElementById("cb-nombre");
  const telInput = document.getElementById("cb-telefono");
  const motivoSelect = document.getElementById("cb-motivo");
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
        errTel.textContent = "Por favor escribí un teléfono válido (mínimo 6 números).";
        valid = false;
      }

      if (!valid) {
        if (errNombre.textContent) nombreInput.focus();
        else telInput.focus();
        return;
      }

      const motivo = motivoSelect ? motivoSelect.value : "Consulta";
      formStatus.textContent = `¡Listo, ${nombre}! Registramos tu pedido sobre "${motivo}" para llamarte al ${tel}. (En la versión publicada se enviará directo a recepción.)`;
      formStatus.hidden = false;
      form.reset();
    });
  }
})();
