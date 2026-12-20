(function () {
  const cfg = window.GSMPLUS_CONFIG || {};

  // Populate dynamic contact links & text from config.js
  if (cfg.telegramUsername) {
    const tgUrl = "https://t.me/" + cfg.telegramUsername;
    document.querySelectorAll("[data-tg-link]").forEach((el) => {
      el.setAttribute("href", tgUrl);
    });
    document.querySelectorAll("[data-tg-handle]").forEach((el) => {
      el.textContent = "@" + cfg.telegramUsername;
    });
  }

  if (cfg.phoneHref) {
    document.querySelectorAll("[data-phone-link]").forEach((el) => {
      el.setAttribute("href", "tel:" + cfg.phoneHref);
    });
  }

  if (cfg.phoneDisplay) {
    document.querySelectorAll("[data-phone-text]").forEach((el) => {
      el.textContent = cfg.phoneDisplay;
    });
  }

  if (cfg.avitoUrl) {
    document.querySelectorAll("[data-avito-link]").forEach((el) => {
      el.setAttribute("href", cfg.avitoUrl);
    });
  }

  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Lead form -> Telegram Bot Endpoint (if configured) or pre-filled Telegram chat
  const form = document.getElementById("lead-form");
  const statusEl = document.getElementById("form-status");

  if (form && statusEl) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const service = (data.get("service") || "").toString().trim();
      const model = (data.get("model") || "").toString().trim();
      const imei = (data.get("imei") || "").toString().trim();
      const mode = (data.get("mode") || "").toString().trim();
      const contact = (data.get("contact") || "").toString().trim();
      const comment = (data.get("comment") || "").toString().trim();

      const messageLines = [
        "📩 Новая заявка с сайта GSM+",
        `Услуга: ${service || "Не указана"}`,
        `Модель: ${model || "Не указана"}`,
        imei ? `IMEI / SN: ${imei}` : null,
        `Формат: ${mode || "Не указан"}`,
        `Контакт: ${contact || "Не указан"}`,
        comment ? `Комментарий: ${comment}` : null
      ].filter(Boolean);

      const messageText = messageLines.join("\n");

      statusEl.className = "form-status is-visible is-info";
      statusEl.textContent = "Формируем заявку...";

      if (cfg.telegramBotEndpoint) {
        try {
          const resp = await fetch(cfg.telegramBotEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              text: messageText,
              service,
              model,
              imei,
              mode,
              contact,
              comment
            })
          });

          if (!resp.ok) throw new Error("HTTP " + resp.status);

          statusEl.className = "form-status is-visible is-success";
          statusEl.textContent =
            "Заявка отправлена в Telegram-бот! Мы ответим в ближайшее время (писать можно 24/7).";
          form.reset();
          return;
        } catch (err) {
          // Fallback to opening Telegram chat directly
        }
      }

      const tgUsername = cfg.telegramUsername || "gsmplus_saratov";
      const tgDeepLink = `https://t.me/${tgUsername}?text=${encodeURIComponent(messageText)}`;

      statusEl.className = "form-status is-visible is-success";
      statusEl.innerHTML = "";
      const textNode = document.createElement("span");
      textNode.textContent =
        "Заявка готова! Нажмите кнопку ниже, чтобы отправить её в Telegram одним кликом (сообщение уже заполнено): ";
      const link = document.createElement("a");
      link.href = tgDeepLink;
      link.target = "_blank";
      link.rel = "noopener";
      link.style.fontWeight = "700";
      link.style.textDecoration = "underline";
      link.textContent = "Открыть Telegram с заявкой →";

      statusEl.appendChild(textNode);
      statusEl.appendChild(link);

      window.open(tgDeepLink, "_blank", "noopener");
    });
  }
})();
