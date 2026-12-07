"use strict";
document.querySelectorAll("[data-copy-email]").forEach((button) => {
 const panel = button.closest("details");
 const address = panel.querySelector("[data-email]");
 const status = panel.querySelector(".copy-status");
 button.hidden = false;
 button.addEventListener("click", async () => {
  status.textContent = "";
  try {
   if (!navigator.clipboard || !window.isSecureContext) throw new Error("Clipboard unavailable");
   await navigator.clipboard.writeText(address.textContent.trim());
   status.textContent = "Скопировано";
  } catch {
   status.textContent = "Не удалось скопировать автоматически. Выделите адрес и скопируйте вручную.";
  }
 });
});
