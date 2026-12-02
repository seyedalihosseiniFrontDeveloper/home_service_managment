import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAppStore } from "@/store";

export default {
  name: "SidebarMenu",

  setup() {
    const router = useRouter();
    const route = useRoute();
    const store = useAppStore();

    const drawer = ref(true);

    const currentUser = computed(() => store.state.auth?.currentUser || null);

    const currentUserName = computed(() => {
      const user = currentUser.value;

      return (
        user?.fullName ||
        user?.name ||
        user?.firstName ||
        user?.mobile ||
        "کاربر"
      );
    });

    const role = computed(() => currentUser.value?.role || "");

    const roleLabel = computed(() => {
      const labels = {
        customer: "پنل مشتری",
        technician: "پنل اوستاکار",
      };

      return labels[role.value] || "پنل کاربری";
    });

    const menuItems = computed(() => {
      const menus = {
        customer: [
          {
            name: "CustomerDashboard",
            label: "داشبورد",
            icon: "dashboard",
            to: "/customer/dashboard",
          },
          {
            name: "CustomerRequestList",
            label: "درخواست‌های من",
            icon: "list_alt",
            to: "/customer/requestList",
          },
          {
            name: "CustomerRequestCreate",
            label: "ثبت درخواست جدید",
            icon: "add_circle_outline",
            to: "/customer/requestCreate",
          },
        ],

        technician: [
          {
            name: "TechnicianDashboard",
            label: "داشبورد",
            icon: "dashboard",
            to: "/technician/dashboard",
          },
          {
            name: "TechnicianRequestList",
            label: "درخواست‌های ارجاع‌شده",
            icon: "assignment",
            to: "/technician/requestList",
          },
        ],
      };

      return menus[role.value] || [];
    });

    async function handleLogout() {
      try {
        await store.dispatch("auth/LOGOUT");
        await router.replace("/account/sign-in");
      } catch (error) {
        console.error("Logout error:", error);
      }
    }

    return {
      drawer,
      route,
      currentUser,
      currentUserName,
      role,
      roleLabel,
      menuItems,
      handleLogout,
    };
  },
};
