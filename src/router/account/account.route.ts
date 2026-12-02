const accountRoutes = [
  {
    path: "/account/sign-in",
    name: "Account-Sign-in",
    component: () => import("@/views/account/sign-in/sign-in.view.vue"),
    meta: {
      requiresAuth: false,
      layout: "default",
    },
  },

    {
    path: "/account/register",
    name: "Account-Register",
    component: () => import("@/views/account/register/register.view.vue"),
    meta: {
      requiresAuth: false,
      layout: "default",
    },
  },
];

export default accountRoutes;
