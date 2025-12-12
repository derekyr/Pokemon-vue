import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // HOME
    {
      path: "/",
      name: "home",
      component: HomeView,
    },

    // ACTIVIDAD 1 — Seleccionar Pokémon inicial
    {
      path: "/seleccionar",
      name: "pokemon-select",
      component: { render: () => null }
    },

    // ACTIVIDAD 2 — MAPA PRINCIPAL
    { 
      path: "/map",
      name: "map",
      component: () => import("../views/MapView.vue"),
    },

    // ACTIVIDAD 3 — LOBBY DE ZONA
    {
      path: "/zone/:id",
      name: "zone",
      component: () => import("../views/ZoneLobbyView.vue"),
      props: true,
    },

    // MISIONES
    {
      path: "/missions",
      name: "missions",
      component: () => import("../views/MissionsView.vue"),
    },

    // PVP (módulos futuros)
    {
      path: "/pvp",
      name: "pvp",
      component: () => import("../views/PvpView.vue"),
    },
  ],
});

export default router;
