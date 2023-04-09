import LoginView from "@/views/LoginView.vue";
import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import { useUserStore } from "@/stores/user";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Dashbord",
      components: {
        default: () => import("@/views/DashBoardVue.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },
    {
      path: "/pos",
      name: "pos",

      components: {
        default: () => import("../views/PointOfSell/PointOfSellView.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },
    {
      path: "/login",
      name: "login",
      components: {
        default: LoginView,
      },
      meta: {
        layout: "FullLayout",
      },
    },

    {
      path: "/product",
      name: "product",
      components: {
        default: () => import("../views/products/ProductView.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },

    {
      path: "/material",
      name: "material",
      components: {
        default: () => import("../views/Material/MaterialView.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },
    {
      path: "/checkMaterial",
      name: "Check Material",
      components: {
        default: () => import("../views/Material/CheckMaterialView.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },
    {
      path: "/bill",
      name: "Bill",
      components: {
        default: () => import("../views/bill/BillView.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },
    {
      path: "/employee",
      name: "employee",

      components: {
        default: () => import("../views/employees/EmployeeView.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },

    {
      path: "/user",
      name: "user",

      components: {
        default: () => import("../views/users/UserView.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },

    {
      path: "/customer",
      name: "customer",

      components: {
        default: () => import("../views/customers/CustomerView.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },

    {
      path: "/store",
      name: "store",

      components: {
        default: () => import("../views/stores/StoreView.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },
    {
      path: "/cio",
      name: "cio",

      components: {
        default: () => import("../views/check_in_outs/CioView.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },
    {
      path: "/ciohistory",
      name: "ciohistory",

      components: {
        default: () => import("../views/check_in_outs/CioHistoryView.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },
    {
      path: "/salary",
      name: "salary",

      components: {
        default: () => import("../views/Salary/SalaryView.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },
    {
      path: "/history",
      name: "history",

      components: {
        default: () => import("../views/PointOfSell/RecieptHistory.vue"),
        menu: () => import("@/components/Menu/MainMenu.vue"),
        header: () => import("@/components/headers/MainHeader.vue"),
      },
      meta: {
        layout: "MainLayout",
      },
    },
  ],
});

export default router;
