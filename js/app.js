import { router, navigateTo } from "./router.js";

document.addEventListener("DOMContentLoaded", () => {
  // Handle back/forward buttons
  window.addEventListener("popstate", router);

  // Intercept link clicks
  document.body.addEventListener("click", (e) => {
    if (e.target.matches("[data-link]")) {
      e.preventDefault();
      navigateTo(e.target.href);
    }
  });

  router();
});
