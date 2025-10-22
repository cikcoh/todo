import { createRouter, createWebHashHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

// import HelloWorld from "@/components/HelloWorld.vue";
import TodoPage from "@/features/todo/pages/TodoPage.vue";

/**
 * route level code-splitting
 * this generates a separate chunk (about.[hash].js) for this route
 * which is lazy-loaded when the route is visited
 */
const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "home",
    component: TodoPage,
  },
  // {
  //   path: "/about",
  //   name: "about",
  //   component: () => import("xx.vue"),
  // }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
