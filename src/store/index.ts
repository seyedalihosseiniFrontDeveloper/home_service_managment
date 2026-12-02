import {
  createStore,
  useStore as baseUseStore
} from "vuex";

import type { RootState } from "@/types/types";

import auth from "./module/auth";
import requests from "./module/requests";

const store = createStore<RootState>({
  modules: {
    auth,
    requests
  },
  strict: import.meta.env.DEV
});

export function useAppStore() {
  return baseUseStore<RootState>();
}

export default store;
