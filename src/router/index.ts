import { createRouter, createWebHistory } from "vue-router";

import accountRoutes from "./account/account.route";
import customerRoutes from "./customer/customer.route";
import technicianRoutes from "./technician/technician.route";

import store from "@/store";

const routes = [
  {
    path: "/customer",
    component: () => import("@/views/panel/customer/index.vue"),
    meta: {
      requiresAuth: true,
      roles: ["customer"],
      layout: "panel",
    },
    children: [
      {
        path: "dashboard",
        name: "CustomerDashboard",
        component: () =>
          import("@/views/panel/dashboard/dashboard.view.vue"),
        meta: {
          requiresAuth: true,
          roles: ["customer"],
          layout: "panel",
        },
      },
      ...customerRoutes,
    ],
  },

  {
    path: "/technician",
    component: () => import("@/views/panel/technician/index.vue"),
    meta: {
      requiresAuth: true,
      roles: ["technician"],
      layout: "panel",
    },
    children: technicianRoutes,
  },

  {
    path: "/account",
    component: () => import("@/views/account/account.view.vue"),
    meta: {
      requiresAuth: false,
      layout: "default",
    },
    children: accountRoutes,
  },


];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

function getDashboardRoute(role: string) {
  const dashboards: Record<string, string> = {
    customer: "CustomerDashboard",
    technician: "TechnicianDashboard",
  };

  return dashboards[role] || null;
}

router.beforeEach((to) => {
  const currentUser = store.state.auth.currentUser;
  const isAuthenticated = !!currentUser;

  const requiresAuth = to.matched.some(
    (record) => record.meta.requiresAuth === true
  );

  const allowedRoles = to.matched
    .flatMap((record) => record.meta.roles || [])
    .filter((role, index, roles) => roles.indexOf(role) === index);

  if (!isAuthenticated && requiresAuth) {
    return {
      name: "Account-Sign-in",
      query: {
        redirect: to.fullPath,
      },
    };
  }

  if (
    isAuthenticated &&
    (to.name === "Account-Sign-in" || to.name === "Account-Register")
  ) {
    const dashboard = getDashboardRoute(currentUser.role);

    return dashboard
      ? { name: dashboard }
      : { name: "forbidden" };
  }

  if (
    isAuthenticated &&
    allowedRoles.length > 0 &&
    !allowedRoles.includes(currentUser.role)
  ) {
    return { name: "forbidden" };
  }

  return true;
});
export default router;
