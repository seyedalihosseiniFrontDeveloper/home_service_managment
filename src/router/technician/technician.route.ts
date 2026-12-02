const technicianRoutes = [
  {
    path: "dashboard",
    name: "TechnicianDashboard",
    component: () =>
      import("@/views/panel/technician/dashboard/dashboard.view.vue"),
    meta: {
      requiresAuth: true,
      roles: ["technician"],
      layout: "panel",
    },
  },
  {
    path: "requestList",
    name: "TechnicianRequestList",
    component: () =>
      import("@/views/panel/technician/requestList/requestList.view.vue"),
    meta: {
      requiresAuth: true,
      roles: ["technician"],
      layout: "panel",
    },
  },
];

export default technicianRoutes;
