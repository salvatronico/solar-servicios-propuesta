(() => {
  const CONTENT_URL = "data/content.json";
  const DEFAULT_WA_NUMBER = "543516798911";
  const DEFAULT_WA_TEXT =
    "Hola, quisiera consultar por los servicios de Solar Servicios Sociales.";
  const SVG_NS = "http://www.w3.org/2000/svg";

  const ICON_SPECS = {
    heart: [
      {
        tag: "path",
        attrs: {
          d: "M12 21s-7-4.43-9.33-8.48C.94 9.5 2.67 5.5 6.5 5.5c2.04 0 3.74 1.15 5.5 3.1 1.76-1.95 3.46-3.1 5.5-3.1 3.83 0 5.56 4 3.83 7.02C19 16.57 12 21 12 21z",
        },
      },
    ],
    "medical-cross": [
      { tag: "path", attrs: { d: "M12 5v14M5 12h14" } },
      { tag: "rect", attrs: { x: "3", y: "3", width: "18", height: "18", rx: "5" } },
    ],
    "shield-check": [
      {
        tag: "path",
        attrs: {
          d: "M12 3l8 3.5v5.5c0 4.65-3.15 7.9-8 9-4.85-1.1-8-4.35-8-9V6.5L12 3z",
        },
      },
      { tag: "path", attrs: { d: "M9 12l2 2 4-4" } },
    ],
    "credit-card": [
      { tag: "rect", attrs: { x: "3", y: "5", width: "18", height: "14", rx: "3" } },
      { tag: "path", attrs: { d: "M3 10h18" } },
      { tag: "path", attrs: { d: "M7 15h4" } },
    ],
    "map-pin": [
      {
        tag: "path",
        attrs: {
          d: "M12 21s7-6.1 7-11a7 7 0 10-14 0c0 4.9 7 11 7 11z",
        },
      },
      { tag: "circle", attrs: { cx: "12", cy: "10", r: "2.5" } },
    ],
    phone: [
      {
        tag: "path",
        attrs: {
          d: "M22 16.92v3a2 2 0 01-2.18 2 19.86 19.86 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.86 19.86 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z",
        },
      },
    ],
    home: [
      {
        tag: "path",
        attrs: {
          d: "M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1v-9.5z",
        },
      },
      { tag: "path", attrs: { d: "M9 21v-7h6v7" } },
    ],
    leaf: [
      {
        tag: "path",
        attrs: {
          d: "M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z",
        },
      },
      {
        tag: "path",
        attrs: {
          d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",
        },
      },
    ],
    paw: [
      { tag: "circle", attrs: { cx: "6.5", cy: "9.5", r: "1.5" } },
      { tag: "circle", attrs: { cx: "10.5", cy: "6", r: "1.5" } },
      { tag: "circle", attrs: { cx: "14.5", cy: "6", r: "1.5" } },
      { tag: "circle", attrs: { cx: "18", cy: "9.5", r: "1.5" } },
      {
        tag: "path",
        attrs: {
          d: "M12 12c-2.5 0-5 2-5 4.2 0 1.6 1.3 2.8 2.8 2.8.8 0 1.5-.3 2.2-.3s1.4.3 2.2.3c1.5 0 2.8-1.2 2.8-2.8 0-2.2-2.5-4.2-5-4.2z",
        },
      },
    ],
    pulse: [{ tag: "path", attrs: { d: "M22 12h-4l-3 9L9 3l-3 9H2" } }],
    tag: [
      {
        tag: "path",
        attrs: {
          d: "M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z",
        },
      },
      { tag: "circle", attrs: { cx: "7", cy: "7", r: "1.25" } },
    ],
    message: [
      {
        tag: "path",
        attrs: {
          d: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
        },
      },
    ],
    users: [
      { tag: "circle", attrs: { cx: "9", cy: "8", r: "3" } },
      { tag: "path", attrs: { d: "M3 19a6 6 0 0112 0" } },
      { tag: "circle", attrs: { cx: "17", cy: "9", r: "2.5" } },
      { tag: "path", attrs: { d: "M16 19a5 5 0 015-4.9" } },
    ],
    sparkles: [
      {
        tag: "path",
        attrs: {
          d: "M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z",
        },
      },
      {
        tag: "path",
        attrs: {
          d: "M19 16l.8 2 .8.8-.8.8-.8 2-.8-2-.8-.8.8-.8.8-2z",
        },
      },
    ],
    "chevron-right": [{ tag: "path", attrs: { d: "M9 18l6-6-6-6" } }],
  };

  const VALID_ICON_TONES = new Set([
    "blue-deep",
    "blue-sky",
    "blue-brand",
    "blue-vivid",
    "neutral",
    "red",
  ]);
  const VALID_BADGE_TONES = new Set(["blue", "green", "urgent", "neutral"]);
  const VALID_CHIP_TONES = new Set(["default", "urgent", "blue"]);
  const VALID_CTA_STYLES = new Set(["primary", "urgent", "whatsapp", "soft"]);

  const THEME_VAR_MAP = {
    bgPure: "--bg-pure",
    bgCanvas: "--bg-canvas",
    bgSoft: "--bg-soft",
    blueDeep: "--blue-deep",
    blueBrand: "--blue-brand",
    blueVivid: "--blue-vivid",
    blueSky: "--blue-sky",
    blueMist: "--blue-mist",
    urgentRed: "--urgent-red",
    urgentRedHover: "--urgent-red-hover",
    waGreen: "--wa-green",
    waGreenHover: "--wa-green-hover",
  };

  const params = new URLSearchParams(window.location.search);
  const isPreviewMode =
    params.get("preview") === "1" || params.get("preview") === "true";
  const MAX_URL_LENGTH = 512;
  const MAX_PREVIEW_PAYLOAD_BYTES = 150000;
  const MAX_PREVIEW_VIEWS = 50;
  const NAME_ALLOWED_RE = /^[A-Za-zÀ-ÖØ-öø-ÿ' .-]{2,80}$/;
  const HAS_TWO_LETTERS_RE = /[A-Za-zÀ-ÖØ-öø-ÿ].*[A-Za-zÀ-ÖØ-öø-ÿ]/;
  const PHONE_ALLOWED_RE = /^[0-9+\-()\s]{6,22}$/;
  const SAFE_ID_RE = /^[a-z0-9-]{1,64}$/;
  const EMAIL_SAFE_RE =
    /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,}$/;
  const CTRL_CHARS_RE = /[\u0000-\u001F\u007F]/g;
  const HAS_CTRL_CHARS_RE = /[\u0000-\u001F\u007F]/;
  const COLOR_SAFE_RE =
    /^(?:#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)|hsla?\(\s*\d{1,3}(?:\.\d+)?\s*,\s*\d{1,3}(?:\.\d+)?%\s*,\s*\d{1,3}(?:\.\d+)?%(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\))$/;
  const CB_RL_KEY = "solar_cb_rl_v1";
  const CB_RL_WINDOW_MS = 10 * 60 * 1000;
  const CB_RL_MAX_SUBMITS = 3;
  const CB_RL_COOLDOWNS_MS = [30 * 1000, 120 * 1000, 600 * 1000];
  const CB_MIN_FILL_MS = 2500;
  let memoryRlState = { submits: [], violations: 0, blockedUntil: 0 };
  let lockedAllowedOrigins = null;
  let verifiedParentOrigin = null;

  if (isPreviewMode) {
    document.documentElement.dataset.preview = "true";
  }

  const topbar = document.getElementById("app-topbar");
  const btnBack = document.getElementById("btn-back");
  const btnBrandCenter = document.getElementById("btn-brand-center");
  const stage = document.getElementById("app-stage");
  const dockNav = document.querySelector(".app-dock");
  const dockEmergency = document.querySelector(".app-dock .dock-btn--urgent");
  const dockWa = document.getElementById("dock-whatsapp");
  const dockPromotions = document.getElementById("dock-promotions");
  const promoBackdrop = document.getElementById("promo-modal-backdrop");
  const promoCloseBtn = document.getElementById("promo-modal-close");
  const promoTitleEl = document.getElementById("promo-modal-title");
  const promoSubtitleEl = document.querySelector(".promo-modal__subtitle");
  const promoListEl = document.getElementById("promo-modal-list");
  const desktopCompareBar = document.querySelector(".desktop-compare-bar");
  const homeSection = document.getElementById("view-inicio");
  const welcomeLogo = document.querySelector(".welcome-logo");
  const welcomeSentinel =
    welcomeLogo || document.getElementById("welcome-brand-sentinel");

  const views = new Map();
  let currentContent = null;
  let baseContent = null;
  const staticDockModes = new Map();
  let currentPromotions = [];
  let lastPromoTrigger = null;
  let currentWaNumber = DEFAULT_WA_NUMBER;
  let currentWaDefaultText = DEFAULT_WA_TEXT;
  let currentCallbackConfig = null;
  let currentViewId = "inicio";
  let isDesktopFrame = window.matchMedia("(min-width: 680px)").matches;
  const desktopQuery = window.matchMedia("(min-width: 680px)");

  function indexViews() {
    views.clear();
    document.querySelectorAll("[data-view]").forEach((section) => {
      views.set(section.dataset.view, section);
    });
  }

  indexViews();

  views.forEach((section, id) => {
    if (section.dataset.dockMode) {
      staticDockModes.set(id, section.dataset.dockMode);
    }
  });

  /* ============================================
     UTILIDADES SEGURAS (DOM SIN innerHTML)
     ============================================ */
  function isSafeCssColor(rawColor) {
    if (typeof rawColor !== "string") return false;
    const trimmed = rawColor.trim();
    if (!trimmed || trimmed.length > 40) return false;
    return COLOR_SAFE_RE.test(trimmed);
  }

  function isLocalHostname(hostname) {
    return hostname === "localhost" || hostname === "127.0.0.1";
  }

  function isSafeId(val) {
    return typeof val === "string" && SAFE_ID_RE.test(val.trim());
  }

  function isSafeEmail(val) {
    if (typeof val !== "string") return false;
    const trimmed = val.trim();
    if (!trimmed || trimmed.length > 120) return false;
    if (HAS_CTRL_CHARS_RE.test(trimmed)) return false;
    return EMAIL_SAFE_RE.test(trimmed);
  }

  function isSafeHref(rawUrl, options = {}) {
    const {
      allowRelative = true,
      allowTelMail = true,
      onlyGoogleMapsEmbed = false,
    } = options;
    if (typeof rawUrl !== "string") return false;
    const trimmed = rawUrl.trim();
    if (!trimmed || trimmed.length > MAX_URL_LENGTH) return false;
    if (HAS_CTRL_CHARS_RE.test(trimmed)) return false;

    const lower = trimmed.toLowerCase();
    if (
      lower.startsWith("javascript:") ||
      lower.startsWith("data:") ||
      lower.startsWith("vbscript:")
    ) {
      return false;
    }

    if (onlyGoogleMapsEmbed) {
      try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== "https:") return false;
        const host = parsed.hostname.toLowerCase();
        return (
          host === "maps.google.com" ||
          (host === "www.google.com" && parsed.pathname.startsWith("/maps"))
        );
      } catch {
        return false;
      }
    }

    if (lower.startsWith("tel:") || lower.startsWith("mailto:")) {
      return allowTelMail;
    }

    if (lower.startsWith("https://")) {
      try {
        new URL(trimmed);
        return true;
      } catch {
        return false;
      }
    }

    if (lower.startsWith("http://")) {
      try {
        const parsed = new URL(trimmed);
        return isLocalHostname(parsed.hostname.toLowerCase());
      } catch {
        return false;
      }
    }

    if (lower.startsWith("//")) {
      return false;
    }

    if (allowRelative) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return false;
      const segments = trimmed.split(/[?#]/)[0].split("/");
      return !segments.some((seg) => seg === "..");
    }

    return false;
  }

  function sanitizeUrl(rawUrl, fallback = "", options = {}) {
    return isSafeHref(rawUrl, options) ? rawUrl.trim() : fallback;
  }

  function sanitizePhoneHref(rawTel) {
    if (typeof rawTel !== "string") return "";
    const cleaned = rawTel.replace(/[^\d+]/g, "");
    const digits = cleaned.replace(/\D/g, "");
    return digits.length >= 6 && digits.length <= 20 ? `tel:${cleaned}` : "";
  }

  function sanitizeWaNumber(rawNum) {
    if (typeof rawNum !== "string") return DEFAULT_WA_NUMBER;
    const digits = rawNum.replace(/\D/g, "");
    return digits.length >= 8 ? digits : DEFAULT_WA_NUMBER;
  }

  function buildWaUrl(number, message) {
    const cleanNum = sanitizeWaNumber(number || currentWaNumber);
    const base = `https://wa.me/${cleanNum}`;
    if (typeof message === "string" && message.trim().length > 0) {
      return `${base}?text=${encodeURIComponent(message)}`;
    }
    return base;
  }

  function getByPath(obj, dotPath) {
    return dotPath.split(".").reduce((acc, key) => {
      if (
        key === "__proto__" ||
        key === "constructor" ||
        key === "prototype"
      ) {
        return undefined;
      }
      if (
        acc &&
        typeof acc === "object" &&
        Object.prototype.hasOwnProperty.call(acc, key)
      ) {
        return acc[key];
      }
      return undefined;
    }, obj);
  }

  function interpolate(rawText, content) {
    if (typeof rawText !== "string") return "";
    if (!content) return rawText;
    return rawText.replace(/\{\{([\w.]+)\}\}/g, (match, tokenPath) => {
      const value = getByPath(content, tokenPath);
      return value !== undefined && value !== null ? String(value) : match;
    });
  }

  function appendBoldSegments(parent, text) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    parts.forEach((part) => {
      if (!part) return;
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
        const strong = document.createElement("strong");
        strong.textContent = part.slice(2, -2);
        parent.appendChild(strong);
      } else {
        parent.appendChild(document.createTextNode(part));
      }
    });
  }

  function setFormattedText(el, rawText, content, { allowBold = false } = {}) {
    if (!el) return;
    el.textContent = "";
    const resolved = interpolate(rawText, content);
    const lines = resolved.split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (idx > 0) {
        el.appendChild(document.createElement("br"));
      }
      if (allowBold) {
        appendBoldSegments(el, line);
      } else {
        el.appendChild(document.createTextNode(line));
      }
    });
  }

  function createSvgIcon(iconName, { strokeWidth = "1.75" } = {}) {
    const spec = ICON_SPECS[iconName] || ICON_SPECS.heart;
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", strokeWidth);
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("focusable", "false");

    spec.forEach((nodeDef) => {
      const child = document.createElementNS(SVG_NS, nodeDef.tag);
      Object.entries(nodeDef.attrs).forEach(([k, v]) => {
        child.setAttribute(k, v);
      });
      svg.appendChild(child);
    });

    return svg;
  }

  function setImgIfChanged(img, asset, defaults = {}) {
    if (!img || !asset || typeof asset !== "object") return;
    const safeSrc = sanitizeUrl(asset.src, "", {
      allowRelative: true,
      allowTelMail: false,
    });
    if (safeSrc && img.getAttribute("src") !== safeSrc) {
      img.setAttribute("src", safeSrc);
    }
    if (typeof asset.alt === "string") {
      img.setAttribute("alt", asset.alt);
    }
    const width = defaults.width ?? asset.width;
    const height = defaults.height ?? asset.height;
    if (width) img.setAttribute("width", String(width));
    if (height) img.setAttribute("height", String(height));
  }

  function createImageElement(asset, { className = "", lazy = false } = {}) {
    const img = document.createElement("img");
    if (className) img.className = className;
    if (lazy) img.setAttribute("loading", "lazy");
    setImgIfChanged(img, asset);
    return img;
  }

  function setMetaContent(selector, value) {
    if (typeof value !== "string" || !value.trim()) return;
    const el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  }

  function setLinkHref(selector, value) {
    const safe = sanitizeUrl(value, "", {
      allowRelative: false,
      allowTelMail: false,
    });
    if (!safe) return;
    const el = document.querySelector(selector);
    if (el) el.setAttribute("href", safe);
  }

  function clearChildren(el) {
    while (el.firstChild) {
      el.removeChild(el.firstChild);
    }
  }

  /* ============================================
     RENDER DE COMPONENTES Y BLOQUES
     ============================================ */
  function createChipElement(chip, content) {
    const span = document.createElement("span");
    const tone = VALID_CHIP_TONES.has(chip.tone) ? chip.tone : "default";
    span.className =
      tone === "default" ? "status-chip" : `status-chip status-chip--${tone}`;
    span.textContent = interpolate(chip.text, content);
    return span;
  }

  function createPeopleIcon(count) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    const shapes =
      Number(count) > 1
        ? [
            { tag: "circle", attrs: { cx: "9", cy: "8", r: "3" } },
            { tag: "path", attrs: { d: "M3 19a6 6 0 0112 0" } },
            { tag: "circle", attrs: { cx: "17", cy: "9", r: "2.5" } },
            { tag: "path", attrs: { d: "M16 19a5 5 0 015-4.9" } },
          ]
        : [
            { tag: "circle", attrs: { cx: "12", cy: "8", r: "3.5" } },
            { tag: "path", attrs: { d: "M5 20a7 7 0 0114 0" } },
          ];

    shapes.forEach((def) => {
      const node = document.createElementNS(SVG_NS, def.tag);
      Object.entries(def.attrs).forEach(([k, v]) => node.setAttribute(k, v));
      svg.appendChild(node);
    });
    return svg;
  }

  function createBubbleElement(item, content) {
    const opensPromo =
      Boolean(item.openPromotions) ||
      (typeof item.openPromoId === "string" && item.openPromoId.trim().length > 0);
    const isLink =
      !opensPromo &&
      !item.goto &&
      typeof item.href === "string" &&
      item.href.trim();
    const el = document.createElement(isLink ? "a" : "button");
    el.className = item.urgent ? "bubble-btn bubble-btn--urgent" : "bubble-btn";

    if (isLink) {
      const safeHref = sanitizeUrl(item.href, "#");
      el.setAttribute("href", safeHref);
      if (item.external) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    } else {
      el.setAttribute("type", "button");
      if (isSafeId(item.openPromoId)) {
        el.setAttribute("data-open-promo-id", item.openPromoId.trim());
      } else if (item.openPromotions) {
        el.setAttribute("data-open-promotions", "true");
      } else if (isSafeId(item.goto)) {
        el.setAttribute("data-goto", item.goto.trim());
      }
    }

    const iconTone = VALID_ICON_TONES.has(item.iconTone)
      ? item.iconTone
      : "blue-deep";
    const iconWrap = document.createElement("span");
    iconWrap.className = `bubble-icon bubble-icon--${iconTone}`;
    iconWrap.setAttribute("aria-hidden", "true");
    iconWrap.appendChild(createSvgIcon(item.icon, { strokeWidth: "1.75" }));

    const copy = document.createElement("span");
    copy.className = "bubble-copy";

    if (Array.isArray(item.badges) && item.badges.length > 0) {
      const badgesWrap = document.createElement("span");
      badgesWrap.className = "bubble-badges";
      item.badges.forEach((badgeDef) => {
        if (!badgeDef || typeof badgeDef.text !== "string" || !badgeDef.text.trim()) {
          return;
        }
        const tone = VALID_BADGE_TONES.has(badgeDef.tone)
          ? badgeDef.tone
          : "blue";
        const badge = document.createElement("span");
        badge.className = `bubble-badge bubble-badge--${tone}`;
        badge.textContent = interpolate(badgeDef.text, content);
        badgesWrap.appendChild(badge);
      });
      if (badgesWrap.childNodes.length > 0) {
        copy.appendChild(badgesWrap);
      }
    } else if (item.badge) {
      const badge = document.createElement("span");
      badge.className = "bubble-badge";
      badge.textContent = interpolate(item.badge, content);
      copy.appendChild(badge);
    }

    const title = document.createElement("span");
    title.className = "bubble-title";
    title.textContent = interpolate(item.title, content);
    copy.appendChild(title);

    if (item.desc) {
      const desc = document.createElement("span");
      desc.className = "bubble-desc";
      desc.textContent = interpolate(item.desc, content);
      copy.appendChild(desc);
    }

    const arrow = document.createElement("span");
    arrow.className = "bubble-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.appendChild(createSvgIcon("chevron-right", { strokeWidth: "2" }));

    el.appendChild(iconWrap);
    el.appendChild(copy);
    el.appendChild(arrow);
    return el;
  }

  function renderIntroBlock(block, content) {
    const wrap = document.createElement("div");
    wrap.className = "view-intro";

    if (block.chip && block.chip.text) {
      wrap.appendChild(createChipElement(block.chip, content));
    }

    const heading = document.createElement("h2");
    heading.className = "view-title";
    heading.setAttribute("tabindex", "-1");
    setFormattedText(heading, block.title, content);
    wrap.appendChild(heading);

    if (block.subtitle) {
      const sub = document.createElement("p");
      sub.className = "view-subtitle";
      setFormattedText(sub, block.subtitle, content);
      wrap.appendChild(sub);
    }

    return wrap;
  }

  function renderBubblesBlock(block, content) {
    const list = document.createElement("div");
    list.className = "bubble-list";
    if (block.ariaLabel) {
      list.setAttribute("role", "navigation");
      list.setAttribute("aria-label", interpolate(block.ariaLabel, content));
    }
    (block.items || []).forEach((item) => {
      list.appendChild(createBubbleElement(item, content));
    });
    return list;
  }

  function renderStepsBlock(block, content) {
    const list = document.createElement("ol");
    list.className = "step-list";

    (block.items || []).forEach((step, idx) => {
      const li = document.createElement("li");
      li.className = "step-item";

      const num = document.createElement("span");
      num.className = "step-num";
      num.setAttribute("aria-hidden", "true");
      num.textContent = String(idx + 1);

      const copy = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.textContent = interpolate(step.title, content);
      const p = document.createElement("p");
      setFormattedText(p, step.text, content, { allowBold: true });

      copy.appendChild(h3);
      copy.appendChild(p);
      li.appendChild(num);
      li.appendChild(copy);
      list.appendChild(li);
    });

    return list;
  }

  function renderDetailCardBlock(block, content) {
    const card = document.createElement("div");
    card.className = "detail-card";

    if (block.logo && block.logo.src) {
      const logoRow = document.createElement("div");
      logoRow.className = "detail-logo-row";
      logoRow.appendChild(
        createImageElement(block.logo, { className: "partner-logo", lazy: true })
      );
      if (block.chip && block.chip.text) {
        logoRow.appendChild(createChipElement(block.chip, content));
      }
      card.appendChild(logoRow);
    } else if (block.chip && block.chip.text) {
      card.appendChild(createChipElement(block.chip, content));
    }

    const heading = document.createElement("h2");
    heading.className = "view-title";
    heading.setAttribute("tabindex", "-1");
    setFormattedText(heading, block.title, content);
    card.appendChild(heading);

    if (block.subtitle) {
      const sub = document.createElement("p");
      sub.className = "view-subtitle";
      setFormattedText(sub, block.subtitle, content);
      card.appendChild(sub);
    }

    if (block.quote) {
      const quote = document.createElement("p");
      quote.className = "quote-highlight";
      setFormattedText(quote, block.quote, content);
      card.appendChild(quote);
    }

    if (block.body) {
      const paragraphs = Array.isArray(block.body) ? block.body : [block.body];
      paragraphs.forEach((text) => {
        if (!text) return;
        const p = document.createElement("p");
        p.className = "card-body-text";
        setFormattedText(p, text, content, { allowBold: true });
        card.appendChild(p);
      });
    }

    if (block.highlightStat && (block.highlightStat.label || block.highlightStat.value)) {
      const stat = document.createElement("div");
      stat.className = "highlight-stat";

      const label = document.createElement("span");
      label.className = "highlight-stat__label";
      label.textContent = interpolate(block.highlightStat.label, content);

      const value = document.createElement("span");
      value.className = "highlight-stat__value";
      value.textContent = interpolate(block.highlightStat.value, content);

      stat.appendChild(label);
      stat.appendChild(value);
      card.appendChild(stat);
    }

    if (block.pillList && Array.isArray(block.pillList.items)) {
      const ul = document.createElement("ul");
      ul.className = "pill-list";
      if (block.pillList.ariaLabel) {
        ul.setAttribute(
          "aria-label",
          interpolate(block.pillList.ariaLabel, content)
        );
      }
      block.pillList.items.forEach((item) => {
        const li = document.createElement("li");
        if (item && typeof item === "object") {
          const text = interpolate(item.text, content);
          if (item.strong) {
            const strong = document.createElement("strong");
            strong.textContent = text;
            li.appendChild(strong);
          } else {
            li.textContent = text;
          }
        } else {
          li.textContent = interpolate(String(item), content);
        }
        ul.appendChild(li);
      });
      card.appendChild(ul);
    }

    if (Array.isArray(block.checkList) && block.checkList.length > 0) {
      const ul = document.createElement("ul");
      ul.className = "check-list";
      block.checkList.forEach((item) => {
        const li = document.createElement("li");
        setFormattedText(li, item, content, { allowBold: true });
        ul.appendChild(li);
      });
      card.appendChild(ul);
    }

    if (block.notice) {
      const notice = document.createElement("div");
      notice.className = "notice-box";
      const p = document.createElement("p");
      setFormattedText(p, block.notice, content, { allowBold: true });
      notice.appendChild(p);
      card.appendChild(notice);
    }

    if (Array.isArray(block.infoList) && block.infoList.length > 0) {
      const dl = document.createElement("dl");
      dl.className = "info-dl";
      block.infoList.forEach((row) => {
        const dt = document.createElement("dt");
        dt.textContent = interpolate(row.label, content);
        const dd = document.createElement("dd");
        const valText = interpolate(row.value, content);
        if (row.href && isSafeHref(row.href)) {
          const a = document.createElement("a");
          a.className = "inline-link";
          a.setAttribute("href", row.href.trim());
          a.textContent = valText;
          dd.appendChild(a);
        } else {
          dd.textContent = valText;
        }
        dl.appendChild(dt);
        dl.appendChild(dd);
      });
      card.appendChild(dl);
    }

    return card;
  }

  function renderCardsBlock(block, content) {
    const grid = document.createElement("div");
    grid.className = "option-grid";

    (block.items || []).forEach((item) => {
      const article = document.createElement("article");
      article.className = "mini-card";

      const h3 = document.createElement("h3");
      h3.textContent = interpolate(item.title, content);
      article.appendChild(h3);

      if (item.text) {
        const p = document.createElement("p");
        setFormattedText(p, item.text, content, { allowBold: true });
        article.appendChild(p);
      }

      if (Array.isArray(item.checkList) && item.checkList.length > 0) {
        const ul = document.createElement("ul");
        ul.className = "check-list check-list--compact";
        item.checkList.forEach((liText) => {
          const li = document.createElement("li");
          setFormattedText(li, liText, content, { allowBold: true });
          ul.appendChild(li);
        });
        article.appendChild(ul);
      }

      grid.appendChild(article);
    });

    return grid;
  }

  function renderInsurersNoteBlock(block, content) {
    const aside = document.createElement("aside");
    aside.className = "insurers-note";
    if (block.ariaLabel) {
      aside.setAttribute("aria-label", interpolate(block.ariaLabel, content));
    }

    const title = document.createElement("p");
    title.className = "insurers-note__title";
    title.textContent = interpolate(block.title, content);
    aside.appendChild(title);

    const logosWrap = document.createElement("div");
    logosWrap.className = "insurers-note__logos";
    (block.logos || []).forEach((logo) => {
      logosWrap.appendChild(createImageElement(logo, { lazy: true }));
    });
    aside.appendChild(logosWrap);

    const caption = document.createElement("p");
    caption.className = "insurers-note__caption";
    setFormattedText(caption, block.caption, content);
    aside.appendChild(caption);

    return aside;
  }

  function renderChannelsBlock(block, content) {
    const useContact = block.useContact !== false;
    const c = content.contact || {};
    const emergency = useContact ? { ...c.emergency, ...block.emergency } : block.emergency;
    const office = useContact ? { ...c.office, ...block.office } : block.office;
    const whatsapp = useContact ? { ...c.whatsapp, ...block.whatsapp } : block.whatsapp;
    const emailData = useContact
      ? { emailLabel: c.office?.emailLabel, email: c.office?.email, ...block.email }
      : block.email;
    const socials = block.socials || (useContact ? c.socials : []);

    const wrap = document.createElement("div");
    wrap.className = "channel-list";

    if (emergency && emergency.display) {
      const a = document.createElement("a");
      a.className = "channel-row channel-row--urgent";
      const href = sanitizePhoneHref(emergency.tel || emergency.display);
      if (href) a.setAttribute("href", href);

      const label = document.createElement("span");
      label.className = "channel-row__label";
      label.textContent = interpolate(
        emergency.channelLabel || "Urgencias 24 hs",
        content
      );

      const value = document.createElement("span");
      value.className = "channel-row__value";
      value.textContent = emergency.display;

      a.appendChild(label);
      a.appendChild(value);
      wrap.appendChild(a);
    }

    if (office && Array.isArray(office.phones) && office.phones.length > 0) {
      const group = document.createElement("div");
      group.className = "channel-group";

      const label = document.createElement("span");
      label.className = "channel-row__label";
      label.textContent = interpolate(office.label || "Oficina", content);

      const row = document.createElement("div");
      row.className = "channel-btns-row";

      office.phones.forEach((phone) => {
        const pill = document.createElement("a");
        pill.className = "tel-pill";
        const href = sanitizePhoneHref(phone.tel || phone.display);
        if (href) pill.setAttribute("href", href);
        pill.textContent = phone.display;
        row.appendChild(pill);
      });

      group.appendChild(label);
      group.appendChild(row);
      wrap.appendChild(group);
    }

    if (whatsapp && whatsapp.number) {
      const a = document.createElement("a");
      a.className = "channel-row channel-row--wa";
      a.setAttribute("href", buildWaUrl(whatsapp.number, whatsapp.message));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");

      const label = document.createElement("span");
      label.className = "channel-row__label";
      label.textContent = interpolate(
        whatsapp.channelLabel || "WhatsApp oficial",
        content
      );

      const value = document.createElement("span");
      value.className = "channel-row__value";
      value.textContent = whatsapp.display || whatsapp.number;

      a.appendChild(label);
      a.appendChild(value);
      wrap.appendChild(a);
    }

    if (emailData && isSafeEmail(emailData.email)) {
      const safeEmail = emailData.email.trim();
      const a = document.createElement("a");
      a.className = "channel-row";
      a.setAttribute("href", `mailto:${safeEmail}`);

      const label = document.createElement("span");
      label.className = "channel-row__label";
      label.textContent = interpolate(
        emailData.emailLabel || "Correo electrónico",
        content
      );

      const value = document.createElement("span");
      value.className = "channel-row__value";
      value.textContent = safeEmail;

      a.appendChild(label);
      a.appendChild(value);
      wrap.appendChild(a);
    }

    if (Array.isArray(socials) && socials.length > 0) {
      const row = document.createElement("div");
      row.className = "social-links-row";
      socials.forEach((social) => {
        const safeUrl = sanitizeUrl(social.url, "", {
          allowRelative: false,
          allowTelMail: false,
        });
        if (!safeUrl) return;
        const a = document.createElement("a");
        a.className = "cta-btn cta-btn--soft";
        a.setAttribute("href", safeUrl);
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");

        const span = document.createElement("span");
        span.textContent = social.label;
        a.appendChild(span);
        row.appendChild(a);
      });
      if (row.childNodes.length > 0) {
        wrap.appendChild(row);
      }
    }

    return wrap;
  }

  function renderLocationCardBlock(block, content, iframeCache) {
    const useLoc = block.useContactLocation !== false;
    const loc = content.contact?.location || {};
    const office = content.contact?.office || {};

    const titleText = block.title || (useLoc ? loc.branchName : "");
    const streetText = block.street || (useLoc ? loc.street : "");
    const cityText = block.cityLine || (useLoc ? loc.cityLine : "");
    const hoursText = block.hours || (useLoc ? office.hours : "");
    const photo = block.photo || (useLoc ? loc.photo : null);
    const mapEmbedUrl = block.mapEmbedUrl || (useLoc ? loc.mapEmbedUrl : "");
    const mapEmbedTitle =
      block.mapEmbedTitle || (useLoc ? loc.mapEmbedTitle : "Mapa");

    const card = document.createElement("div");
    card.className = "detail-card";

    const heading = document.createElement("h2");
    heading.className = "view-title";
    heading.setAttribute("tabindex", "-1");
    heading.textContent = interpolate(titleText, content);
    card.appendChild(heading);

    if (streetText || cityText) {
      const addr = document.createElement("p");
      addr.className = "location-address";
      const combined = [streetText, cityText].filter(Boolean).join("\n");
      setFormattedText(addr, combined, content);
      card.appendChild(addr);
    }

    if (hoursText) {
      const hours = document.createElement("p");
      hours.className = "location-hours";
      hours.textContent = interpolate(hoursText, content);
      card.appendChild(hours);
    }

    if (photo && photo.src) {
      const photoWrap = document.createElement("div");
      photoWrap.className = "location-photo";
      photoWrap.appendChild(createImageElement(photo, { lazy: true }));
      card.appendChild(photoWrap);
    }

    const safeMapUrl = sanitizeUrl(mapEmbedUrl, "", {
      allowRelative: false,
      allowTelMail: false,
      onlyGoogleMapsEmbed: true,
    });
    if (safeMapUrl) {
      const mapWrap = document.createElement("div");
      mapWrap.className = "location-map";

      let iframe = iframeCache.get(safeMapUrl);
      if (iframe) {
        iframeCache.delete(safeMapUrl);
      } else {
        iframe = document.createElement("iframe");
        iframe.setAttribute("src", safeMapUrl);
        iframe.setAttribute("loading", "lazy");
        iframe.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
        iframe.setAttribute(
          "sandbox",
          "allow-scripts allow-same-origin allow-popups"
        );
      }
      iframe.setAttribute("title", interpolate(mapEmbedTitle, content));
      mapWrap.appendChild(iframe);
      card.appendChild(mapWrap);
    }

    return card;
  }

  function renderCallbackFormBlock(block, content) {
    currentCallbackConfig = block;

    const card = document.createElement("div");
    card.className = "detail-card";

    const heading = document.createElement("h2");
    heading.className = "view-title";
    heading.setAttribute("tabindex", "-1");
    heading.textContent = interpolate(block.title, content);
    card.appendChild(heading);

    if (block.subtitle) {
      const sub = document.createElement("p");
      sub.className = "view-subtitle";
      sub.textContent = interpolate(block.subtitle, content);
      card.appendChild(sub);
    }

    const fields = block.fields || {};
    const form = document.createElement("form");
    form.id = "callback-form";
    form.className = "simple-form";
    form.setAttribute("novalidate", "");
    form.dataset.loadedAt = String(Date.now());

    // Nombre
    const gNombre = document.createElement("div");
    gNombre.className = "form-group";
    const lNombre = document.createElement("label");
    lNombre.setAttribute("for", "cb-nombre");
    lNombre.appendChild(
      document.createTextNode(`${interpolate(fields.nameLabel || "Nombre y apellido", content)} `)
    );
    const req1 = document.createElement("span");
    req1.className = "required-mark";
    req1.textContent = "*";
    lNombre.appendChild(req1);

    const iNombre = document.createElement("input");
    iNombre.id = "cb-nombre";
    iNombre.name = "nombre";
    iNombre.type = "text";
    iNombre.autocomplete = "name";
    iNombre.required = true;
    iNombre.minLength = 2;
    iNombre.maxLength = 80;
    iNombre.placeholder = fields.namePlaceholder || "";

    const eNombre = document.createElement("span");
    eNombre.className = "field-error";
    eNombre.id = "err-nombre";
    eNombre.setAttribute("aria-live", "polite");

    gNombre.appendChild(lNombre);
    gNombre.appendChild(iNombre);
    gNombre.appendChild(eNombre);

    // Teléfono
    const gTel = document.createElement("div");
    gTel.className = "form-group";
    const lTel = document.createElement("label");
    lTel.setAttribute("for", "cb-telefono");
    lTel.appendChild(
      document.createTextNode(`${interpolate(fields.phoneLabel || "Teléfono o celular", content)} `)
    );
    const req2 = document.createElement("span");
    req2.className = "required-mark";
    req2.textContent = "*";
    lTel.appendChild(req2);

    const iTel = document.createElement("input");
    iTel.id = "cb-telefono";
    iTel.name = "telefono";
    iTel.type = "tel";
    iTel.setAttribute("inputmode", "tel");
    iTel.autocomplete = "tel";
    iTel.required = true;
    iTel.minLength = 6;
    iTel.maxLength = 22;
    iTel.placeholder = fields.phonePlaceholder || "";

    const eTel = document.createElement("span");
    eTel.className = "field-error";
    eTel.id = "err-telefono";
    eTel.setAttribute("aria-live", "polite");

    gTel.appendChild(lTel);
    gTel.appendChild(iTel);
    gTel.appendChild(eTel);

    // Motivo
    const gMotivo = document.createElement("div");
    gMotivo.className = "form-group";
    const lMotivo = document.createElement("label");
    lMotivo.setAttribute("for", "cb-motivo");
    lMotivo.textContent = interpolate(fields.reasonLabel || "Motivo", content);

    const sMotivo = document.createElement("select");
    sMotivo.id = "cb-motivo";
    sMotivo.name = "motivo";
    (fields.reasons || ["Consulta"]).forEach((reason) => {
      const opt = document.createElement("option");
      opt.value = reason;
      opt.textContent = reason;
      sMotivo.appendChild(opt);
    });

    gMotivo.appendChild(lMotivo);
    gMotivo.appendChild(sMotivo);

    // Honeypot invisible anti-bots
    const hpWrap = document.createElement("div");
    hpWrap.className = "hp-field";
    hpWrap.setAttribute("aria-hidden", "true");
    const hpLabel = document.createElement("label");
    hpLabel.setAttribute("for", "cb-website");
    hpLabel.textContent = "Sitio web";
    const hpInput = document.createElement("input");
    hpInput.id = "cb-website";
    hpInput.name = "website";
    hpInput.type = "text";
    hpInput.tabIndex = -1;
    hpInput.autocomplete = "off";
    hpInput.maxLength = 120;
    hpWrap.appendChild(hpLabel);
    hpWrap.appendChild(hpInput);

    // Submit
    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.className = "cta-btn cta-btn--primary";
    submitBtn.textContent = interpolate(
      block.submitLabel || "Solicitar que me llamen",
      content
    );

    const status = document.createElement("div");
    status.id = "form-status";
    status.className = "form-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    status.hidden = true;

    form.appendChild(gNombre);
    form.appendChild(gTel);
    form.appendChild(gMotivo);
    form.appendChild(hpWrap);
    form.appendChild(submitBtn);
    form.appendChild(status);
    card.appendChild(form);

    return card;
  }

  function renderActionStack(actions, content) {
    if (!Array.isArray(actions) || actions.length === 0) return null;
    const stack = document.createElement("div");
    stack.className = "action-stack";

    actions.forEach((action) => {
      const style = VALID_CTA_STYLES.has(action.style) ? action.style : "primary";
      const labelText = interpolate(action.label, content);

      if (action.kind === "goto") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `cta-btn cta-btn--${style}`;
        if (isSafeId(action.target)) {
          btn.setAttribute("data-goto", action.target.trim());
        }
        const span = document.createElement("span");
        span.textContent = labelText;
        btn.appendChild(span);
        stack.appendChild(btn);
        return;
      }

      let href = "";
      let openNewTab = Boolean(action.external);

      if (action.kind === "whatsapp") {
        const number = action.number || content.contact?.whatsapp?.number;
        const msg =
          action.message !== undefined
            ? interpolate(action.message, content)
            : "";
        href = buildWaUrl(number, msg);
        openNewTab = action.external !== false;
      } else if (action.kind === "emergency") {
        const em = content.contact?.emergency || {};
        href = sanitizePhoneHref(em.tel || em.display);
      } else if (action.kind === "tel") {
        href = sanitizePhoneHref(action.tel);
      } else if (action.kind === "url") {
        const rawHref = action.useContactMap
          ? content.contact?.location?.mapExternalUrl
          : action.href;
        href = sanitizeUrl(rawHref, "", {
          allowRelative: true,
          allowTelMail: true,
        });
        openNewTab = action.external !== false;
      }

      if (!href) return;
      const a = document.createElement("a");
      a.className = `cta-btn cta-btn--${style}`;
      a.setAttribute("href", href);
      if (openNewTab) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      }

      const span = document.createElement("span");
      span.textContent = labelText;
      a.appendChild(span);
      stack.appendChild(a);
    });

    return stack.childNodes.length > 0 ? stack : null;
  }

  function renderBlock(block, content, iframeCache) {
    if (!block || typeof block !== "object") return null;
    switch (block.type) {
      case "intro":
        return renderIntroBlock(block, content);
      case "bubbles":
        return renderBubblesBlock(block, content);
      case "steps":
        return renderStepsBlock(block, content);
      case "detailCard":
        return renderDetailCardBlock(block, content);
      case "cards":
        return renderCardsBlock(block, content);
      case "insurersNote":
        return renderInsurersNoteBlock(block, content);
      case "channels":
        return renderChannelsBlock(block, content);
      case "locationCard":
        return renderLocationCardBlock(block, content, iframeCache);
      case "callbackForm":
        return renderCallbackFormBlock(block, content);
      default:
        return null;
    }
  }

  /* ============================================
     HIDRATACIÓN DE TODO EL DOCUMENTO
     ============================================ */
  function applyTheme(theme) {
    const rootStyle = document.documentElement.style;
    Object.values(THEME_VAR_MAP).forEach((cssVar) => {
      rootStyle.removeProperty(cssVar);
    });
    rootStyle.removeProperty("--focus-ring");

    if (!theme || typeof theme !== "object") return;
    Object.entries(THEME_VAR_MAP).forEach(([key, cssVar]) => {
      const value = theme[key];
      if (isSafeCssColor(value)) {
        rootStyle.setProperty(cssVar, value.trim());
      }
    });
    if (isSafeCssColor(theme.blueVivid)) {
      rootStyle.setProperty("--focus-ring", theme.blueVivid.trim());
    }
  }

  function applySeo(seo) {
    if (!seo || typeof seo !== "object") return;
    if (typeof seo.title === "string" && seo.title.trim()) {
      document.title = seo.title;
    }
    setMetaContent('meta[name="description"]', seo.description);
    setMetaContent('meta[name="theme-color"]', seo.themeColor);
    if (seo.canonical) {
      setLinkHref('link[rel="canonical"]', seo.canonical);
      setMetaContent('meta[property="og:url"]', seo.canonical);
    }
    if (seo.og && typeof seo.og === "object") {
      setMetaContent('meta[property="og:site_name"]', seo.og.siteName);
      setMetaContent('meta[property="og:title"]', seo.og.title);
      setMetaContent('meta[property="og:description"]', seo.og.description);
      setMetaContent('meta[property="og:image"]', seo.og.image);
      setMetaContent('meta[property="og:image:alt"]', seo.og.imageAlt);
    }
    if (seo.twitter && typeof seo.twitter === "object") {
      setMetaContent('meta[name="twitter:title"]', seo.twitter.title);
      setMetaContent('meta[name="twitter:description"]', seo.twitter.description);
      setMetaContent('meta[name="twitter:image"]', seo.twitter.image);
    }
  }

  function applyContent(data) {
    if (!data || typeof data !== "object") {
      throw new Error("El contenido debe ser un objeto JSON válido.");
    }
    if (!data.welcome || !Array.isArray(data.views)) {
      throw new Error("Faltan las secciones requeridas 'welcome' o 'views'.");
    }

    currentContent = data;
    currentCallbackConfig = null;

    const site = data.site || {};
    const contact = data.contact || {};
    const welcome = data.welcome || {};

    if (site.lang) {
      document.documentElement.setAttribute("lang", site.lang);
    }
    applyTheme(site.theme);
    applySeo(data.seo);

    // Topbar
    if (btnBack && site.topbar?.backAriaLabel) {
      btnBack.setAttribute("aria-label", site.topbar.backAriaLabel);
    }
    if (btnBrandCenter) {
      if (site.topbar?.brandAriaLabel) {
        btnBrandCenter.setAttribute("aria-label", site.topbar.brandAriaLabel);
      }
      const topbarLogo = btnBrandCenter.querySelector("img");
      if (topbarLogo && site.logo) {
        setImgIfChanged(topbarLogo, site.logo, {
          width: site.logo.topbarWidth || site.logo.width,
          height: site.logo.topbarHeight || site.logo.height,
        });
      }
    }

    // Contact / Dock
    currentWaNumber = sanitizeWaNumber(
      contact.whatsapp?.number || DEFAULT_WA_NUMBER
    );
    currentWaDefaultText =
      contact.whatsapp?.defaultMessage || welcome.waText || DEFAULT_WA_TEXT;

    if (dockNav && contact.dock?.ariaLabel) {
      dockNav.setAttribute("aria-label", contact.dock.ariaLabel);
    }

    if (dockEmergency) {
      const showEmergency = contact.dock?.showEmergency !== false;
      dockEmergency.hidden = !showEmergency;
      const em = contact.emergency;
      if (em) {
        const telHref = sanitizePhoneHref(em.tel || em.display);
        if (telHref) dockEmergency.setAttribute("href", telHref);
        const strongEl = dockEmergency.querySelector(".dock-btn__copy strong");
        const spanEl = dockEmergency.querySelector(".dock-btn__copy span");
        if (strongEl && em.dockTitle) strongEl.textContent = em.dockTitle;
        if (spanEl && em.display) spanEl.textContent = em.display;
      }
    }

    if (dockWa) {
      const showWa = contact.dock?.showWhatsapp !== false;
      dockWa.hidden = !showWa;
      const labelSpan = dockWa.querySelector("span");
      if (labelSpan && contact.whatsapp?.dockLabel) {
        labelSpan.textContent = contact.whatsapp.dockLabel;
      }
    }

    // Barra comparativa de escritorio
    if (desktopCompareBar) {
      const links = site.footer?.desktopLinks;
      if (Array.isArray(links) && links.length > 0) {
        clearChildren(desktopCompareBar);
        links.forEach((link, idx) => {
          const safeHref = sanitizeUrl(link.href, "");
          if (!safeHref) return;
          if (desktopCompareBar.childNodes.length > 0 && idx > 0) {
            const sep = document.createElement("span");
            sep.setAttribute("aria-hidden", "true");
            sep.textContent = "·";
            desktopCompareBar.appendChild(sep);
          }
          const a = document.createElement("a");
          a.setAttribute("href", safeHref);
          if (link.external) {
            a.setAttribute("target", "_blank");
            a.setAttribute("rel", "noopener noreferrer");
          }
          a.textContent = link.label;
          desktopCompareBar.appendChild(a);
        });
        desktopCompareBar.hidden = desktopCompareBar.childNodes.length === 0;
      } else if (Array.isArray(links)) {
        clearChildren(desktopCompareBar);
        desktopCompareBar.hidden = true;
      }
    }

    // Vista inicio (in-place para preservar sentinel e IntersectionObserver)
    if (homeSection) {
      if (welcome.navTitle) homeSection.dataset.title = welcome.navTitle;
      if (typeof welcome.waText === "string") {
        homeSection.dataset.waText = interpolate(welcome.waText, data);
      }

      const heroImg = homeSection.querySelector(".welcome-photo");
      if (heroImg && welcome.photo) {
        setImgIfChanged(heroImg, welcome.photo);
      }

      const heroLogo = homeSection.querySelector(".welcome-logo");
      if (heroLogo && site.logo) {
        setImgIfChanged(heroLogo, site.logo);
      }

      const heroTitle = homeSection.querySelector(".welcome-title");
      if (heroTitle && welcome.title) {
        setFormattedText(heroTitle, welcome.title, data);
      }

      const homeBubbleList = homeSection.querySelector(".home-options .bubble-list");
      if (homeBubbleList && Array.isArray(welcome.items)) {
        if (welcome.navAriaLabel) {
          homeBubbleList.setAttribute(
            "aria-label",
            interpolate(welcome.navAriaLabel, data)
          );
        }
        clearChildren(homeBubbleList);
        welcome.items.forEach((item) => {
          homeBubbleList.appendChild(createBubbleElement(item, data));
        });
      }

      const hubFooter = homeSection.querySelector(".hub-footer");
      if (hubFooter && site.footer) {
        let trustEl = hubFooter.querySelector(".hub-trust");
        if (site.footer.hubTrust) {
          if (!trustEl) {
            trustEl = document.createElement("p");
            trustEl.className = "hub-trust";
            hubFooter.appendChild(trustEl);
          }
          trustEl.textContent = interpolate(site.footer.hubTrust, data);
        }

        const compareCfg = site.footer.hubCompareLink;
        let compareEl = hubFooter.querySelector(".hub-compare-link");
        if (compareCfg && compareCfg.visible !== false && compareCfg.label) {
          const safeHref = sanitizeUrl(compareCfg.href, "");
          if (safeHref) {
            if (!compareEl) {
              compareEl = document.createElement("a");
              compareEl.className = "hub-compare-link";
              hubFooter.appendChild(compareEl);
            }
            compareEl.setAttribute("href", safeHref);
            compareEl.textContent = compareCfg.label;
            compareEl.hidden = false;
          }
        } else if (compareEl) {
          compareEl.hidden = true;
        }
      }
    }

    // Subvistas: cachear iframes de mapa para evitar recargas en preview en vivo
    if (stage) {
      const iframeCache = new Map();
      stage.querySelectorAll(".location-map iframe").forEach((iframe) => {
        const src = iframe.getAttribute("src");
        if (src && !iframeCache.has(src)) {
          iframeCache.set(src, iframe);
        }
      });

      stage.querySelectorAll("section.view--sub").forEach((section) => {
        section.remove();
      });

      data.views.forEach((viewDef) => {
        if (!viewDef || !isSafeId(viewDef.id) || viewDef.id === "inicio") return;
        const viewId = viewDef.id.trim();
        const section = document.createElement("section");
        section.className = "view view--sub";
        section.id = `view-${viewId}`;
        section.dataset.view = viewId;
        section.dataset.parent = isSafeId(viewDef.parent)
          ? viewDef.parent.trim()
          : "inicio";
        section.dataset.title = viewDef.navTitle || viewId;
        if (typeof viewDef.waText === "string") {
          section.dataset.waText = interpolate(viewDef.waText, data);
        }
        section.dataset.dockMode =
          viewDef.dockMode === "promotions" ? "promotions" : "default";
        section.hidden = true;

        (viewDef.blocks || []).forEach((block) => {
          const node = renderBlock(block, data, iframeCache);
          if (node) section.appendChild(node);
        });

        const actionStack = renderActionStack(viewDef.actions, data);
        if (actionStack) section.appendChild(actionStack);

        stage.appendChild(section);
      });
    }

    indexViews();

    // Mantener la vista actual sin reiniciar scroll ni animaciones
    const safeViewId = views.has(currentViewId) ? currentViewId : "inicio";
    currentViewId = safeViewId;
    views.forEach((section, id) => {
      section.hidden = id !== safeViewId;
      section.classList.remove("is-entering-forward", "is-entering-back");
    });

    renderPromotionsModal(data);
    updateDockWhatsApp(views.get(safeViewId));
    updateDockMode(views.get(safeViewId), { animate: false });
    updateHeaderVisibility();
  }

  /* ============================================
     PROMOCIONES (BOTÓN ANCHO COMPLETO + MODAL)
     ============================================ */
  function getActivePromotions(content) {
    const cfg = content?.promotions;
    if (!cfg || cfg.enabled === false || !Array.isArray(cfg.items)) {
      return [];
    }
    return cfg.items.filter((item) => item && item.active !== false);
  }

  function renderPromotionsModal(content) {
    if (
      content?.promotions === undefined &&
      promoListEl &&
      promoListEl.querySelector(".promo-card")
    ) {
      return;
    }
    const cfg = content?.promotions || {};
    const items = getActivePromotions(content);
    currentPromotions = items;

    if (dockPromotions) {
      const labelEl = dockPromotions.querySelector(".dock-promo-label");
      const countEl = dockPromotions.querySelector(".dock-promo-count");
      if (labelEl) {
        labelEl.textContent = interpolate(cfg.buttonLabel || "Promociones", content);
      }
      if (countEl) {
        countEl.textContent = String(items.length);
        countEl.hidden = items.length === 0;
      }
    }

    if (promoTitleEl) {
      promoTitleEl.textContent = interpolate(
        cfg.modalTitle || "Promociones activas",
        content
      );
    }
    if (promoSubtitleEl) {
      promoSubtitleEl.textContent = interpolate(
        cfg.modalSubtitle || "Elegí un plan y consultá por WhatsApp con un asesor.",
        content
      );
    }

    if (!promoListEl) return;
    clearChildren(promoListEl);

    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.className = "promo-card__summary";
      empty.textContent = "No hay promociones activas en este momento.";
      promoListEl.appendChild(empty);
      return;
    }

    const defaultCta = cfg.defaultCtaLabel || "Más información";
    const categoryClassMap = {
      Individual: "promo-cat--individual",
      Grupal: "promo-cat--grupal",
      Familiar: "promo-cat--familiar",
    };

    items.forEach((promo) => {
      const card = document.createElement("article");
      card.className = "promo-card";
      if (isSafeId(promo.id)) {
        card.setAttribute("data-promo-id", promo.id.trim());
      }

      const meta = document.createElement("div");
      meta.className = "promo-card__meta";

      const cat = document.createElement("span");
      const catKey =
        promo.category in categoryClassMap ? promo.category : "Individual";
      cat.className = `promo-cat ${categoryClassMap[catKey]}`;
      cat.textContent = catKey;

      const people = document.createElement("span");
      people.className = "promo-people";
      people.appendChild(createPeopleIcon(promo.peopleCount));
      const peopleText = document.createElement("span");
      const fallbackPeople =
        Number(promo.peopleCount) === 1
          ? "1 persona"
          : `${Number(promo.peopleCount) || 1} personas`;
      peopleText.textContent = interpolate(
        promo.peopleLabel || fallbackPeople,
        content
      );
      people.appendChild(peopleText);

      meta.appendChild(cat);
      meta.appendChild(people);

      const title = document.createElement("h3");
      title.className = "promo-card__title";
      title.textContent = interpolate(promo.title, content);

      const summary = document.createElement("p");
      summary.className = "promo-card__summary";
      summary.textContent = interpolate(promo.summary, content);

      const footer = document.createElement("div");
      footer.className = "promo-card__footer";

      const priceWrap = document.createElement("div");
      priceWrap.className = "promo-price";
      if (promo.pricePrefix) {
        const prefix = document.createElement("span");
        prefix.className = "promo-price__prefix";
        prefix.textContent = interpolate(promo.pricePrefix, content);
        priceWrap.appendChild(prefix);
      }
      const amount = document.createElement("strong");
      amount.className = "promo-price__amount";
      amount.textContent = interpolate(promo.price, content);
      priceWrap.appendChild(amount);
      if (promo.pricePeriod) {
        const period = document.createElement("span");
        period.className = "promo-price__period";
        period.textContent = interpolate(promo.pricePeriod, content);
        priceWrap.appendChild(period);
      }

      const waMessage = promo.whatsappMessage
        ? interpolate(promo.whatsappMessage, content)
        : `Hola, quiero más información sobre la promoción ${promo.title}.`;
      const cta = document.createElement("a");
      cta.className = "promo-card__cta";
      cta.setAttribute("href", buildWaUrl(currentWaNumber, waMessage));
      cta.setAttribute("target", "_blank");
      cta.setAttribute("rel", "noopener noreferrer");
      cta.textContent = interpolate(promo.ctaLabel || defaultCta, content);

      footer.appendChild(priceWrap);
      footer.appendChild(cta);

      card.appendChild(meta);
      card.appendChild(title);
      card.appendChild(summary);
      card.appendChild(footer);
      promoListEl.appendChild(card);
    });
  }

  function updateDockMode(viewEl, { animate = false } = {}) {
    if (!dockNav) return;
    const requestedPromo = viewEl?.dataset.dockMode === "promotions";
    const hasPromos =
      currentPromotions.length > 0 ||
      Boolean(promoListEl && promoListEl.querySelector(".promo-card"));
    const usePromoDock = Boolean(requestedPromo && dockPromotions && hasPromos);
    const prevMode = dockNav.dataset.mode || "default";
    dockNav.dataset.mode = usePromoDock ? "promotions" : "default";

    if (usePromoDock) {
      if (dockEmergency) dockEmergency.hidden = true;
      if (dockWa) dockWa.hidden = true;
      dockPromotions.hidden = false;
      if (animate || prevMode !== "promotions") {
        dockPromotions.classList.remove("is-entering");
        void dockPromotions.offsetWidth;
        dockPromotions.classList.add("is-entering");
      }
    } else {
      const dockCfg = currentContent?.contact?.dock;
      if (dockEmergency) {
        dockEmergency.hidden = dockCfg?.showEmergency === false;
      }
      if (dockWa) {
        dockWa.hidden = dockCfg?.showWhatsapp === false;
      }
      if (dockPromotions) {
        dockPromotions.hidden = true;
        dockPromotions.classList.remove("is-entering");
      }
    }
  }

  function openPromotionsModal(highlightPromoId = null, triggerEl = null) {
    if (!promoBackdrop) return;
    lastPromoTrigger = triggerEl || document.activeElement;
    promoBackdrop.hidden = false;

    let targetCard = null;
    if (promoListEl) {
      promoListEl.querySelectorAll(".promo-card").forEach((card) => {
        const match =
          typeof highlightPromoId === "string" &&
          highlightPromoId.length > 0 &&
          card.getAttribute("data-promo-id") === highlightPromoId;
        card.classList.toggle("promo-card--featured", match);
        if (match) targetCard = card;
      });
    }

    if (promoCloseBtn) {
      promoCloseBtn.focus({ preventScroll: true });
    }
    if (targetCard && typeof targetCard.scrollIntoView === "function") {
      targetCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function closePromotionsModal({ restoreFocus = true } = {}) {
    if (!promoBackdrop || promoBackdrop.hidden) return;
    promoBackdrop.hidden = true;
    if (promoListEl) {
      promoListEl.querySelectorAll(".promo-card--featured").forEach((c) => {
        c.classList.remove("promo-card--featured");
      });
    }
    if (restoreFocus && lastPromoTrigger && typeof lastPromoTrigger.focus === "function") {
      lastPromoTrigger.focus({ preventScroll: true });
    }
    lastPromoTrigger = null;
  }

  /* ============================================
     NAVEGACIÓN Y ENCABEZADO DINÁMICO
     ============================================ */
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
    if (!dockWa) return;
    const msg = viewEl?.dataset.waText || currentWaDefaultText;
    dockWa.href = buildWaUrl(currentWaNumber, msg);
  }

  function resetScrollTop() {
    if (stage) stage.scrollTop = 0;
    window.scrollTo({
      top: 0,
      behavior: "instant" in window ? "instant" : "auto",
    });
  }

  function notifyParent(message) {
    if (!isPreviewMode || window.parent === window || !verifiedParentOrigin) {
      return;
    }
    try {
      window.parent.postMessage(message, verifiedParentOrigin);
    } catch {
      // Ignorar errores de mensajería si el host restringe postMessage
    }
  }

  function navigateTo(
    targetId,
    { pushHash = true, direction = "forward", moveFocus = true } = {}
  ) {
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
    closePromotionsModal({ restoreFocus: false });
    updateDockWhatsApp(nextView);
    updateDockMode(nextView, { animate: !isSame });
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

    if (!isSame) {
      notifyParent({ type: "cms:view-changed", viewId: safeId });
    }
  }

  // Botones burbuja / CTA con data-goto o disparadores de Promociones
  document.addEventListener("click", (e) => {
    const promoIdTrigger = e.target.closest("[data-open-promo-id]");
    if (promoIdTrigger) {
      openPromotionsModal(
        promoIdTrigger.getAttribute("data-open-promo-id"),
        promoIdTrigger
      );
      return;
    }

    const promoTrigger = e.target.closest("[data-open-promotions]");
    if (promoTrigger) {
      openPromotionsModal(null, promoTrigger);
      return;
    }

    const trigger = e.target.closest("[data-goto]");
    if (!trigger) return;
    const target = trigger.getAttribute("data-goto");
    if (target) {
      navigateTo(target, { pushHash: true, direction: "forward" });
    }
  });

  if (dockPromotions) {
    dockPromotions.addEventListener("click", () => {
      openPromotionsModal(null, dockPromotions);
    });
  }

  if (promoCloseBtn) {
    promoCloseBtn.addEventListener("click", () => {
      closePromotionsModal();
    });
  }

  if (promoBackdrop) {
    promoBackdrop.addEventListener("click", (e) => {
      if (e.target === promoBackdrop) {
        closePromotionsModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && promoBackdrop && !promoBackdrop.hidden) {
      closePromotionsModal();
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

  // Logo centrado del encabezado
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

  // Scroll listeners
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

  /* ============================================
     ANTI-SPAM Y RATE LIMIT LOCAL (SOLO CLIENTE)
     Nota: En formularios con backend real se debe
     repetir la validación y el límite en el servidor.
     ============================================ */
  function readRlState() {
    try {
      const raw = window.localStorage.getItem(CB_RL_KEY);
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
      // Fallback a memoria si localStorage está bloqueado
    }
    return memoryRlState;
  }

  function writeRlState(state) {
    memoryRlState = state;
    try {
      window.localStorage.setItem(CB_RL_KEY, JSON.stringify(state));
    } catch {
      // Ignorar si no hay storage disponible
    }
  }

  function normalizeTextInput(raw) {
    return String(raw || "")
      .replace(CTRL_CHARS_RE, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  const staticCallbackForm = document.getElementById("callback-form");
  if (staticCallbackForm && !staticCallbackForm.dataset.loadedAt) {
    staticCallbackForm.dataset.loadedAt = String(Date.now());
  }

  // Formulario delegado "Consultas y Reclamos" (funciona en estático, hidratado y preview)
  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement) || form.id !== "callback-form") {
      return;
    }

    e.preventDefault();
    const nombreInput = form.querySelector("#cb-nombre");
    const telInput = form.querySelector("#cb-telefono");
    const motivoSelect = form.querySelector("#cb-motivo");
    const hpInput = form.querySelector("#cb-website");
    const errNombre = form.querySelector("#err-nombre");
    const errTel = form.querySelector("#err-telefono");
    const formStatus = form.querySelector("#form-status");

    if (!nombreInput || !telInput || !errNombre || !errTel || !formStatus) {
      return;
    }

    errNombre.textContent = "";
    errTel.textContent = "";
    formStatus.hidden = true;

    // 1) Honeypot invisible anti-bots: descarte silencioso
    if (hpInput && hpInput.value.trim().length > 0) {
      form.reset();
      form.dataset.loadedAt = String(Date.now());
      return;
    }

    const now = Date.now();
    const rlState = readRlState();
    rlState.submits = rlState.submits.filter(
      (ts) => Number.isFinite(ts) && now - ts < CB_RL_WINDOW_MS
    );

    // 2) Cooldown progresivo si hubo demasiados intentos recientes
    if (now < rlState.blockedUntil) {
      const waitSecs = Math.max(1, Math.ceil((rlState.blockedUntil - now) / 1000));
      formStatus.textContent = `Demasiados intentos recientes. Por favor esperá ${waitSecs} segundos antes de volver a enviar.`;
      formStatus.hidden = false;
      return;
    }

    // 3) Tiempo mínimo humano desde que se cargó el formulario
    const loadedAt = Number(form.dataset.loadedAt || 0);
    if (loadedAt > 0 && now - loadedAt < CB_MIN_FILL_MS) {
      formStatus.textContent =
        "Por favor tomate un instante antes de enviar tu solicitud.";
      formStatus.hidden = false;
      return;
    }

    let valid = true;
    const nombre = normalizeTextInput(nombreInput.value);
    const tel = normalizeTextInput(telInput.value);
    const telDigits = tel.replace(/\D/g, "");
    const fieldsCfg = currentCallbackConfig?.fields || {};

    if (
      nombre.length < 2 ||
      nombre.length > 80 ||
      !NAME_ALLOWED_RE.test(nombre) ||
      !HAS_TWO_LETTERS_RE.test(nombre)
    ) {
      errNombre.textContent =
        fieldsCfg.nameError ||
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
        fieldsCfg.phoneError ||
        "Por favor escribí un teléfono válido (entre 6 y 15 dígitos).";
      valid = false;
    }

    // 4) Validar motivo contra las opciones permitidas
    let motivo = "Consulta";
    if (motivoSelect) {
      const allowedReasons = Array.from(motivoSelect.options).map((o) => o.value);
      const selected = normalizeTextInput(motivoSelect.value);
      if (allowedReasons.includes(selected)) {
        motivo = selected;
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

    // 5) Registrar envío y aplicar bloqueo progresivo si supera el máximo en 10 min
    rlState.submits.push(now);
    if (rlState.submits.length > CB_RL_MAX_SUBMITS) {
      const idx = Math.min(rlState.violations, CB_RL_COOLDOWNS_MS.length - 1);
      rlState.blockedUntil = now + CB_RL_COOLDOWNS_MS[idx];
      rlState.violations += 1;
      writeRlState(rlState);
      const waitSecs = Math.ceil(CB_RL_COOLDOWNS_MS[idx] / 1000);
      formStatus.textContent = `Demasiados intentos recientes. Por favor esperá ${waitSecs} segundos antes de volver a enviar.`;
      formStatus.hidden = false;
      return;
    }
    writeRlState(rlState);

    const template =
      currentCallbackConfig?.successTemplate ||
      '¡Listo, {{nombre}}! Registramos tu pedido sobre "{{motivo}}" para comunicarnos al {{telefono}}. (En la versión publicada se enviará directo a recepción.)';

    formStatus.textContent = template
      .replaceAll("{{nombre}}", nombre)
      .replaceAll("{{motivo}}", motivo)
      .replaceAll("{{telefono}}", tel);
    formStatus.hidden = false;
    form.reset();
    form.dataset.loadedAt = String(Date.now());
  });

  // Inicializar inmediatamente con HTML estático (sin bloquear primer pintado)
  const initialHash = window.location.hash.replace(/^#/, "");
  const initialView = views.has(initialHash) ? initialHash : "inicio";
  navigateTo(initialView, {
    pushHash: false,
    direction: "forward",
    moveFocus: false,
  });

  /* ============================================
     MODO PREVIEW EN VIVO (?preview=1)
     ============================================ */
  function isLocalOrigin(origin) {
    try {
      const parsed = new URL(origin);
      return (
        parsed.protocol === "http:" &&
        isLocalHostname(parsed.hostname.toLowerCase())
      );
    } catch {
      return false;
    }
  }

  function isOriginAllowed(origin) {
    if (typeof origin !== "string" || !origin || origin === "null") {
      return false;
    }
    if (isLocalOrigin(origin)) {
      return true;
    }
    if (Array.isArray(lockedAllowedOrigins) && lockedAllowedOrigins.length > 0) {
      return lockedAllowedOrigins.includes(origin);
    }
    return false;
  }

  function getReferrerOrigin() {
    if (!document.referrer) return null;
    try {
      const origin = new URL(document.referrer).origin;
      return isOriginAllowed(origin) ? origin : null;
    } catch {
      return null;
    }
  }

  function isValidPreviewPayload(payload) {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return false;
    }
    let serialized = "";
    try {
      serialized = JSON.stringify(payload);
    } catch {
      return false;
    }
    if (serialized.length > MAX_PREVIEW_PAYLOAD_BYTES) {
      return false;
    }
    if (!payload.welcome || typeof payload.welcome !== "object") {
      return false;
    }
    if (!Array.isArray(payload.views) || payload.views.length > MAX_PREVIEW_VIEWS) {
      return false;
    }
    if (
      Array.isArray(payload.welcome.items) &&
      payload.welcome.items.length > 30
    ) {
      return false;
    }
    if (
      payload.promotions &&
      Array.isArray(payload.promotions.items) &&
      payload.promotions.items.length > 30
    ) {
      return false;
    }
    for (const v of payload.views) {
      if (!v || typeof v !== "object") return false;
      if (Array.isArray(v.blocks) && v.blocks.length > 30) return false;
      if (Array.isArray(v.actions) && v.actions.length > 12) return false;
    }
    return true;
  }

  function sendReadyMessage(targetWindow, origin) {
    if (!targetWindow || !isOriginAllowed(origin)) return;
    const msg = {
      type: "cms:ready",
      schemaVersion: currentContent?.schemaVersion || "1.0.0",
      siteId: currentContent?.site?.id || "solar",
      currentView: currentViewId,
    };
    try {
      targetWindow.postMessage(msg, origin);
    } catch {
      // Ignorar si el host bloquea postMessage
    }
  }

  function normalizePreviewPayload(payload) {
    const normalized = { ...payload };
    // Evitar que un preview altere la lista blanca de orígenes en memoria
    if (payload.site && typeof payload.site === "object") {
      normalized.site = {
        ...payload.site,
        preview: {
          allowedOrigins: Array.isArray(lockedAllowedOrigins)
            ? [...lockedAllowedOrigins]
            : [],
        },
      };
    }

    const isLegacyPayload = payload.promotions === undefined;
    if (isLegacyPayload && baseContent?.promotions) {
      normalized.promotions = baseContent.promotions;
    }

    if (Array.isArray(payload.views)) {
      normalized.views = payload.views.map((v) => {
        if (!v || typeof v !== "object" || v.dockMode !== undefined) return v;
        const fallbackDock =
          baseContent?.views?.find((bv) => bv && bv.id === v.id)?.dockMode ||
          staticDockModes.get(v.id);
        return fallbackDock ? { ...v, dockMode: fallbackDock } : v;
      });
    }

    if (
      isLegacyPayload &&
      Array.isArray(payload.welcome?.items) &&
      Array.isArray(baseContent?.welcome?.items)
    ) {
      normalized.welcome = {
        ...payload.welcome,
        items: payload.welcome.items.map((item) => {
          if (
            !item ||
            typeof item !== "object" ||
            !item.goto ||
            item.badges !== undefined ||
            item.badge !== undefined
          ) {
            return item;
          }
          const baseItem = baseContent.welcome.items.find(
            (bi) => bi && bi.goto === item.goto
          );
          if (baseItem && Array.isArray(baseItem.badges)) {
            return { ...item, badges: baseItem.badges };
          }
          return item;
        }),
      };
    }

    return normalized;
  }

  if (isPreviewMode) {
    window.addEventListener("message", (event) => {
      if (window.parent === window || event.source !== window.parent) return;
      if (!isOriginAllowed(event.origin)) return;
      const msg = event.data;
      if (!msg || typeof msg !== "object" || typeof msg.type !== "string") {
        return;
      }

      const replyTarget = event.source || window.parent;
      const replyOrigin = event.origin;
      verifiedParentOrigin = replyOrigin;

      if (msg.type === "cms:ping") {
        sendReadyMessage(replyTarget, replyOrigin);
        return;
      }

      if (msg.type === "cms:update") {
        try {
          const payload = msg.payload || msg.content;
          if (!isValidPreviewPayload(payload)) {
            throw new Error(
              "Payload inválido o demasiado grande (máx. 150 KB / 50 vistas)."
            );
          }
          const safePayload = normalizePreviewPayload(payload);
          applyContent(safePayload);
          replyTarget?.postMessage(
            { type: "cms:ack", ok: true, currentView: currentViewId },
            replyOrigin
          );
        } catch (err) {
          replyTarget?.postMessage(
            {
              type: "cms:ack",
              ok: false,
              error: err instanceof Error ? err.message : String(err),
            },
            replyOrigin
          );
        }
        return;
      }

      if (msg.type === "cms:navigate") {
        if (typeof msg.viewId === "string" && views.has(msg.viewId)) {
          navigateTo(msg.viewId, {
            pushHash: false,
            direction: "forward",
            moveFocus: false,
          });
          replyTarget?.postMessage(
            { type: "cms:ack", ok: true, currentView: currentViewId },
            replyOrigin
          );
        } else {
          replyTarget?.postMessage(
            {
              type: "cms:ack",
              ok: false,
              error: `Vista no encontrada: ${String(msg.viewId)}`,
            },
            replyOrigin
          );
        }
        return;
      }

      if (msg.type === "cms:open-promotions") {
        const promoId = isSafeId(msg.promoId) ? msg.promoId.trim() : null;
        openPromotionsModal(promoId);
        replyTarget?.postMessage(
          { type: "cms:ack", ok: true, currentView: currentViewId },
          replyOrigin
        );
        return;
      }

      if (msg.type === "cms:close-promotions") {
        closePromotionsModal({ restoreFocus: false });
        replyTarget?.postMessage(
          { type: "cms:ack", ok: true, currentView: currentViewId },
          replyOrigin
        );
      }
    });
  }

  /* ============================================
     CARGA INICIAL DESDE data/content.json
     ============================================ */
  async function loadContent() {
    try {
      const response = await fetch(CONTENT_URL, {
        cache: isPreviewMode ? "no-store" : "no-cache",
      });
      if (!response.ok) return;
      const json = await response.json();
      baseContent = json;
      if (lockedAllowedOrigins === null) {
        const rawOrigins = json?.site?.preview?.allowedOrigins;
        lockedAllowedOrigins = Array.isArray(rawOrigins)
          ? rawOrigins.filter(
              (o) => typeof o === "string" && o.startsWith("https://")
            )
          : [];
      }
      applyContent(json);
    } catch {
      if (lockedAllowedOrigins === null) lockedAllowedOrigins = [];
      // Fallback silencioso: se conserva el HTML estático intacto
    } finally {
      if (isPreviewMode && window.parent !== window) {
        const refOrigin = verifiedParentOrigin || getReferrerOrigin();
        if (refOrigin) {
          verifiedParentOrigin = refOrigin;
          sendReadyMessage(window.parent, refOrigin);
        }
      }
    }
  }

  loadContent();
})();
