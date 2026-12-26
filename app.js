(() => {
  const WA_BASE = "https://wa.me/543516798911?text=";
  const STORAGE_KEY_TEXT = "solar_text_lg";

  const topbar = document.getElementById("app-topbar");
  const topbarTitle = document.getElementById("topbar-title");
  const btnBack = document.getElementById("btn-back");
  const btnHome = document.getElementById("btn-home");
  const btnTextSize = document.getElementById("btn-text-size");
  const stage = document.getElementById("app-stage");
  const dockWa = document.getElementById("dock-whatsapp");

  const viewSections = Array.from(document.querySelectorAll("[data-view]"));
  const views = new Map();
  viewSections.forEach((section) => {
    views.set(section.dataset.view, section);
  });

  let currentViewId = "inicio";

  function applyTextSize(enabled) {
    document.documentElement.classList.toggle("text-lg", enabled);
    if (btnTextSize) {
      btnTextSize.setAttribute("aria-pressed", String(enabled));
      btnTextSize.setAttribute(
        "aria-label",
        enabled ? "Restaurar tamaño de letra normal" : "Agrandar tamaño de letra"
      );
      const label = btnTextSize.querySelector(".text-size-btn__label");
      if (label) label.textContent = enabled ? "A-" : "A+";
    }
  }

  // Restaurar preferencia de tamaño de texto
  try {
    const saved = localStorage.getItem(STORAGE_KEY_TEXT);
    if (saved === "1") applyTextSize(true);
  } catch {
    // Sin acceso a almacenamiento local
  }

  if (btnTextSize) {
    btnTextSize.addEventListener("click", () => {
      const next = !document.documentElement.classList.contains("text-lg");
      applyTextSize(next);
      try {
        localStorage.setItem(STORAGE_KEY_TEXT, next ? "1" : "0");
      } catch {
        // Ignorar si está restringido
      }
    });
  }

  function updateDockWhatsApp(viewEl) {
    if (!dockWa || !viewEl) return;
    const msg =
      viewEl.dataset.waText ||
      "Hola, quisiera consultar por los servicios de Solar Servicios Sociales.";
    dockWa.href = `${WA_BASE}${encodeURIComponent(msg)}`;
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
      // Reiniciar animación de entrada según dirección
      void nextView.offsetWidth;
      nextView.classList.add(
        direction === "back" ? "is-entering-back" : "is-entering-forward"
      );
    }

    currentViewId = safeId;

    const isHome = safeId === "inicio";
    if (topbar) {
      topbar.dataset.home = String(isHome);
    }
    if (topbarTitle) {
      topbarTitle.textContent = nextView.dataset.title || "Solar";
    }

    updateDockWhatsApp(nextView);

    // Llevar scroll al principio tanto en móvil como en marco desktop
    if (stage) stage.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

    if (pushHash) {
      const desiredHash = `#${safeId}`;
      if (window.location.hash !== desiredHash) {
        window.location.hash = desiredHash;
      }
    }

    if (moveFocus) {
      const heading = nextView.querySelector(".view-title");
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

  // Botón ← Volver
  if (btnBack) {
    btnBack.addEventListener("click", () => {
      const current = views.get(currentViewId);
      const parentId = current?.dataset.parent || "inicio";
      navigateTo(parentId, { pushHash: true, direction: "back" });
    });
  }

  // Botón Inicio
  if (btnHome) {
    btnHome.addEventListener("click", () => {
      navigateTo("inicio", { pushHash: true, direction: "back" });
    });
  }

  // Navegación nativa del navegador / botón Atrás del teléfono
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

  // Inicializar según hash actual (sin forzar foco inicial)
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
