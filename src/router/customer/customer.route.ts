const customerRoutes = [
  {
    path: "/customer/requestCreate",
    name: "CustomerRequestCreate",
    component: () =>
      import("@/views/panel/customer/requestCreate/requestCreate.view.vue"),
    meta: {
      requiresAuth: true,
      roles: [],
      layout: "panel",
    },
  },

   {
    path: "/customer/requestList",
    name: "CustomerRequestList",
    component: () =>
      import("@/views/panel/customer/requestList/requestList.view.vue"),
    meta: {
      requiresAuth: true,
      roles: [],
      layout: "panel",
    },
  },
];

export default customerRoutes;
