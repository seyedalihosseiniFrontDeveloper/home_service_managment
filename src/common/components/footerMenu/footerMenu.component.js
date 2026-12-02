import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAppStore } from "@/store";

export default {
  name: "footer-menu",

  setup() {
    const route = useRoute();
    const router = useRouter();
    const store = useAppStore();

    const currentUser = computed(() => store.state.auth?.currentUser || null);

    const role = computed(() => currentUser.value?.role || "");

    const customerMenu = [
      {
        name: "dashboard",
        label: "داشبورد",
        icon: "dashboard",
        to: "/customer/dashboard",
      },
      {
        name: "requestList",
        label: "درخواست‌ها",
        icon: "receipt_long",
        to: "/customer/requestList",
      },
      {
        name: "requestCreate",
        label: "ثبت درخواست",
        icon: "add_circle_outline",
        to: "/customer/requestCreate",
      },
    ];

    const technicianMenu = [
      {
        name: "dashboard",
        label: "داشبورد",
        icon: "dashboard",
        to: "/technician/dashboard",
      },
      {
        name: "requestList",
        label: "درخواست‌ها",
        icon: "assignment",
        to: "/technician/requestList",
      },
    ];

    const menuItems = computed(() => {
      if (role.value === "customer") {
        return customerMenu;
      }

      if (role.value === "technician") {
        return technicianMenu;
      }

      return [];
    });

    const activeTab = computed(() => {
      const currentItem = menuItems.value.find(
        (item) => item.to === route.path
      );

      return currentItem?.name || "";
    });

    const handleLogout = async () => {
      try {
        await store.dispatch("auth/LOGOUT");
        await router.replace("/account/sign-in");
      } catch (error) {
        console.error("Logout error:", error);
      }
    };

    return {
      menuItems,
      activeTab,
      handleLogout,
    };
  },
};
