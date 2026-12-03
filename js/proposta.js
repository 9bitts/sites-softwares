/* ==========================================================
   9bitts — Configurador de proposta
   Soma itens selecionados e monta o e-mail final (multi-idioma)
   ========================================================== */

(function () {
  "use strict";

  const inputs = Array.from(document.querySelectorAll(".builder-input"));
  const summaryItems = document.getElementById("summaryItems");
  const summaryEmpty = document.getElementById("summaryEmpty");
  const totalMonthlyEl = document.getElementById("totalMonthly");
  const openEmailFormBtn = document.getElementById("openEmailForm");
  const emailForm = document.getElementById("emailForm");
  const confirmMsg = document.getElementById("confirmMsg");

  if (!inputs.length) return;

  function currentLang() {
    try { return localStorage.getItem("9bitts_lang") || "pt"; } catch (e) { return "pt"; }
  }

  function tr(key) {
    return window.t ? window.t(currentLang(), key) : key;
  }

  function itemTitle(key) {
    return tr("item." + key + ".title");
  }

  function formatBRL(value) {
    return "R$ " + Number(value).toLocaleString("pt-BR");
  }

  function isQuote(input) {
    return input.getAttribute("data-quote") === "true";
  }

  function floorValue(input) {
    var n = parseFloat(input.getAttribute("data-floor"));
    return isNaN(n) ? 0 : n;
  }

  function isFloor(input) {
    return floorValue(input) > 0;
  }

  function lineAmount(input) {
    if (isFloor(input)) {
      return tr("price.aPartirDe") + " " + formatBRL(floorValue(input)) + tr("price.perMonth");
    }
    if (isQuote(input)) return tr("price.toQuote");
    var price = parseFloat(input.getAttribute("data-price")) || 0;
    var recurring = input.getAttribute("data-recurring") === "true";
    return formatBRL(price) + (recurring ? tr("price.perMonth") : "");
  }

  function totals(selected) {
    var monthly = 0;
    var floor = 0;
    var quote = false;
    selected.forEach(function (i) {
      if (isFloor(i)) {
        floor += floorValue(i);
        return;
      }
      if (isQuote(i)) {
        quote = true;
        return;
      }
      monthly += parseFloat(i.getAttribute("data-price")) || 0;
    });
    var sum = monthly + floor;
    var prefix = floor > 0 ? tr("price.aPartirDe") + " " : "";
    var text;
    if (quote && sum > 0) text = tr("price.toQuote") + " + " + prefix + formatBRL(sum) + tr("price.perMonth");
    else if (quote) text = tr("price.toQuote");
    else text = prefix + formatBRL(sum) + tr("price.perMonth");
    return text;
  }

  function getSelected() {
    return inputs.filter((i) => i.checked);
  }

  function render() {
    const selected = getSelected();

    inputs.forEach((i) => {
      const row = i.closest(".item-row");
      row.classList.toggle("checked", i.checked);
    });

    summaryItems.innerHTML = "";
    if (selected.length === 0) {
      summaryEmpty.textContent = tr("summary.empty");
      summaryEmpty.style.display = "block";
    } else {
      summaryEmpty.style.display = "none";
      selected.forEach((i) => {
        const key = i.getAttribute("data-item-key");
        const line = document.createElement("div");
        line.className = "summary-line";
        line.innerHTML = "<span>" + itemTitle(key) + "</span><span>" + lineAmount(i) + "</span>";
        summaryItems.appendChild(line);
      });
    }

    totalMonthlyEl.textContent = totals(selected);
  }

  inputs.forEach((i) => i.addEventListener("change", render));

  // Re-render whenever the language changes (updates item names, currency labels, etc.)
  document.addEventListener("i18n:change", function () {
    render();
    if (confirmMsg && confirmMsg.classList.contains("show")) {
      const key = confirmMsg.classList.contains("error") ? "summary.error" : (confirmMsg.dataset.msg || "summary.confirmMsg");
      confirmMsg.textContent = tr(key);
    }
    document.querySelectorAll(".details-toggle").forEach((btn) => {
      const details = btn.closest(".item-body").querySelector(".item-details");
      const isOpen = details.classList.contains("open");
      btn.textContent = tr(isOpen ? "summary.verMenos" : "summary.verMais");
    });
  });

  render();

  // ---------- "Ver mais detalhes" toggle (não deve marcar/desmarcar o item) ----------
  document.querySelectorAll(".details-toggle").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const details = btn.closest(".item-body").querySelector(".item-details");
      const isOpen = details.classList.toggle("open");
      btn.textContent = tr(isOpen ? "summary.verMenos" : "summary.verMais");
    });
  });

  function openMailto(name, email, selected) {
    const lines = selected.map((i) => {
      const key = i.getAttribute("data-item-key");
      return "- " + itemTitle(key) + ": " + lineAmount(i);
    });
    const totalText = totals(selected);

    let body = tr("mail.intro") + "\n\n";
    body += tr("mail.nameLabel") + ": " + name + "\n";
    body += tr("mail.emailLabel") + ": " + email + "\n\n";
    body += tr("mail.itemsHeader") + "\n" + lines.join("\n") + "\n\n";
    body += tr("mail.recorLabel") + " " + totalText + "\n";
    body += tr("mail.termNote") + "\n";

    const subject = tr("mail.subjectPrefix") + (name || tr("mail.defaultContact"));
    const mailto =
      "mailto:" + encodeURIComponent("diegoalbs@proton.me") +
      "?cc=" + encodeURIComponent(email) +
      "&subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    window.location.href = mailto;
    confirmMsg.dataset.msg = "summary.confirmMailto";
    confirmMsg.textContent = tr("summary.confirmMailto");
    confirmMsg.classList.add("show");
  }

  // ---------- Email flow ----------
  if (openEmailFormBtn && emailForm) {
    openEmailFormBtn.addEventListener("click", () => {
      const selected = getSelected();
      const hasPlan = selected.some((i) => i.type === "radio");
      if (!hasPlan) {
        summaryEmpty.textContent = tr("summary.selectAtLeast");
        summaryEmpty.style.display = "block";
        return;
      }
      emailForm.classList.toggle("open");
    });

    emailForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("nameInput").value.trim();
      const email = document.getElementById("emailInput").value.trim();
      const company = document.getElementById("companyInput");
      const submitBtn = emailForm.querySelector("button[type='submit']");
      const submitLabel = submitBtn ? submitBtn.querySelector("span") : null;
      const selected = getSelected();

      confirmMsg.classList.remove("show", "error");
      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = tr("summary.sending");

      try {
        const response = await fetch("/api/proposta", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name,
            email: email,
            company: company ? company.value : "",
            lang: currentLang(),
            requestId: crypto.randomUUID(),
            items: selected.map((i) => i.getAttribute("data-item-key")),
          }),
        });
        if (!response.ok) throw new Error("send_failed");
        confirmMsg.dataset.msg = "summary.confirmMsg";
        confirmMsg.textContent = tr("summary.confirmMsg");
        confirmMsg.classList.add("show");
        emailForm.reset();
      } catch (err) {
        openMailto(name, email, selected);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = tr("summary.sendBtn");
      }
    });
  }
})();
