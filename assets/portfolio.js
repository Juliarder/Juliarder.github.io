"use strict";
document.querySelectorAll("[data-copy-email]").forEach((button) => {
 const panel = button.closest("details, [data-email-panel]");
 if (!panel) return;
 const address = panel.querySelector("[data-email]");
 const status = panel.querySelector(".copy-status");
 if (!address || !status) return;
 let reset;
 button.hidden = false;
 button.addEventListener("click", async () => {
  window.clearTimeout(reset);
  status.textContent = "";
  try {
   if (!navigator.clipboard || !window.isSecureContext) throw new Error("Clipboard unavailable");
   await navigator.clipboard.writeText(address.textContent.trim());
   status.textContent = "Скопировано";
   reset = window.setTimeout(() => { status.textContent = ""; }, 1600);
  } catch {
   status.textContent = "Не удалось скопировать автоматически. Выделите адрес и скопируйте вручную.";
  }
 });
});
