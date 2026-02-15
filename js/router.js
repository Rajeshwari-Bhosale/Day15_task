import { Home, About, Contact } from "./views.js";

const routes = {
  "/": Home,
  "/about": About,
  "/contact": Contact,
};

export const router = async () => {
  const path = window.location.pathname;
  const view = routes[path] || Home;

  const app = document.getElementById("app");

  // Loading indicator
  app.innerHTML = `<p class="loading">Loading...</p>`;

  // Simulate loading delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  app.innerHTML = view();
};

export const navigateTo = (url) => {
  history.pushState(null, null, url);
  router();
};
